import { useEffect, useState } from 'react';
import { apiRequest } from '../api';
import MovieCard from './MovieCard';

const emptyForm = {
  title: '',
  genre: '',
  year: '',
  rating: '',
  poster: '',
};

export default function Discover({ user }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  async function fetchMovies() {
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest('/api/movies');
      setMovies(data);
    } catch (err) {
      setError(err.message || 'Failed to load movies.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMovies();
  }, []);

  function handleResetFilters() {
    setSearchTerm('');
    setSortBy('');
  }

  function handleOpenAdd() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setError('');
    setStatusMessage('');
  }

  function handleStartEdit(movie) {
    setEditingId(movie._id);
    setForm({
      title: movie.title,
      genre: movie.genre,
      year: String(movie.year),
      rating: String(movie.rating),
      poster: movie.poster,
    });
    setShowForm(true);
    setError('');
    setStatusMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleCancelForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setStatusMessage('');

    const payload = {
      title: form.title.trim(),
      genre: form.genre.trim(),
      year: Number(form.year),
      rating: Number(form.rating),
      poster: form.poster.trim(),
    };

    try {
      if (editingId) {
        const updated = await apiRequest(`/api/movies/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        setMovies((prev) => prev.map((m) => (m._id === editingId ? updated : m)));
        setStatusMessage('Movie updated successfully.');
      } else {
        const created = await apiRequest('/api/movies', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setMovies((prev) => [created, ...prev]);
        setStatusMessage('Movie added successfully.');
      }
      handleCancelForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this movie?')) return;
    setError('');
    setStatusMessage('');
    try {
      await apiRequest(`/api/movies/${id}`, { method: 'DELETE' });
      setMovies((prev) => prev.filter((m) => m._id !== id));
      setStatusMessage('Movie deleted successfully.');
    } catch (err) {
      setError(err.message);
    }
  }

  let displayedMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (sortBy === 'year') {
    displayedMovies = [...displayedMovies].sort((a, b) => b.year - a.year);
  } else if (sortBy === 'rating') {
    displayedMovies = [...displayedMovies].sort((a, b) => b.rating - a.rating);
  }

  return (
    <div id="discover" className="pb-16">
      <div className="discover-controls flex flex-col sm:flex-row gap-4 p-6 max-w-5xl mx-auto items-center justify-center mb-6">
        <input
          type="text"
          placeholder="Search for a movie..."
          aria-label="Search movies"
          className="w-full sm:w-72 p-3 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:border-amber-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          aria-label="Sort movies"
          className="w-full sm:w-56 p-3 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:border-amber-500"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort By...</option>
          <option value="year">Year (Newest)</option>
          <option value="rating">Rating (Highest)</option>
        </select>

        <button
          type="button"
          onClick={handleResetFilters}
          disabled={!searchTerm && !sortBy}
          className="w-full sm:w-auto px-5 py-3 rounded-lg bg-zinc-800 text-zinc-200 border border-zinc-700 hover:border-amber-500 hover:text-amber-400 transition-colors disabled:opacity-40"
        >
          Reset
        </button>

        {user && (
          <button
            type="button"
            onClick={handleOpenAdd}
            className="w-full sm:w-auto px-5 py-3 rounded-lg bg-amber-500 text-zinc-950 font-bold hover:bg-amber-400 transition-colors"
          >
            + Add Movie
          </button>
        )}
      </div>

      {statusMessage && (
        <div className="max-w-3xl mx-auto mb-6 px-6">
          <p className="rounded-lg bg-emerald-900/40 border border-emerald-500 p-3 text-sm text-emerald-200 text-center">
            {statusMessage}
          </p>
        </div>
      )}

      {error && (
        <div className="max-w-3xl mx-auto mb-6 px-6">
          <p className="rounded-lg bg-red-900/50 border border-red-500 p-3 text-sm text-red-200 text-center">
            {error}
          </p>
        </div>
      )}

      {showForm && user && (
        <form
          onSubmit={handleSubmit}
          className="movie-form max-w-2xl mx-auto mb-10 bg-zinc-900 border border-zinc-700 p-6 rounded-lg shadow-lg space-y-4"
        >
          <h3 className="text-xl font-bold text-amber-400">
            {editingId ? 'Edit Movie' : 'Add New Movie'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-zinc-400 mb-1">Title</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full p-2.5 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:border-amber-500"
                placeholder="e.g. Oppenheimer"
              />
            </div>

            <div>
              <label className="block text-sm text-zinc-400 mb-1">Genre</label>
              <input
                type="text"
                required
                value={form.genre}
                onChange={(e) => setForm({ ...form, genre: e.target.value })}
                className="w-full p-2.5 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:border-amber-500"
                placeholder="e.g. Drama"
              />
            </div>

            <div>
              <label className="block text-sm text-zinc-400 mb-1">Year</label>
              <input
                type="number"
                required
                min="1888"
                max="2035"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                className="w-full p-2.5 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:border-amber-500"
                placeholder="e.g. 2023"
              />
            </div>

            <div>
              <label className="block text-sm text-zinc-400 mb-1">Rating (0–10)</label>
              <input
                type="number"
                required
                min="0"
                max="10"
                step="0.1"
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })}
                className="w-full p-2.5 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:border-amber-500"
                placeholder="e.g. 8.6"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-zinc-400 mb-1">Poster URL</label>
            <input
              type="url"
              required
              value={form.poster}
              onChange={(e) => setForm({ ...form, poster: e.target.value })}
              className="w-full p-2.5 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:border-amber-500"
              placeholder="https://..."
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-lg bg-amber-500 text-zinc-950 font-bold hover:bg-amber-400 transition-colors disabled:opacity-50"
            >
              {submitting ? 'Saving...' : editingId ? 'Save Changes' : 'Add Movie'}
            </button>
            <button
              type="button"
              onClick={handleCancelForm}
              className="px-5 py-2.5 rounded-lg bg-zinc-800 text-zinc-200 hover:bg-zinc-700 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-center text-zinc-400 py-16">Loading movies...</p>
      ) : displayedMovies.length === 0 ? (
        <div className="text-center py-16 px-6">
          <p className="text-zinc-400 text-lg mb-4">
            No movies match your search.
          </p>
          {(searchTerm || sortBy) && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-5 py-2.5 rounded-lg bg-amber-500 text-zinc-950 font-semibold hover:bg-amber-400 transition-colors"
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <div className="movies-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 px-6 sm:px-12 w-full max-w-[1400px] mx-auto">
          {displayedMovies.map((movie) => {
            const ownerId = movie.owner?._id || movie.owner;
            const isOwner = Boolean(user && ownerId && String(ownerId) === String(user.id));

            return (
              <MovieCard
                key={movie._id}
                movie={movie}
                isOwner={isOwner}
                onEdit={handleStartEdit}
                onDelete={handleDelete}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
