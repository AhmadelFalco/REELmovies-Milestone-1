export default function MovieCard({ movie, isOwner, onEdit, onDelete }) {
  return (
    <div className="bg-zinc-900 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 flex flex-col">
      <img
        src={movie.poster}
        alt={movie.title}
        className="w-full h-64 object-cover"
      />

      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-white mb-2 truncate" title={movie.title}>
          {movie.title}
        </h3>

        <div className="flex justify-between items-center text-zinc-400 text-sm mb-2">
          <span>{movie.year}</span>
          <span className="text-amber-500 font-semibold">⭐ {movie.rating}</span>
        </div>

        <p className="text-zinc-500 text-sm mb-2">{movie.genre}</p>

        {movie.owner?.name && (
          <p className="text-xs text-zinc-500 mb-3 truncate">
            Added by {movie.owner.name}
          </p>
        )}

        {isOwner && (
          <div className="mt-auto flex gap-2 pt-2 border-t border-zinc-800">
            <button
              type="button"
              onClick={() => onEdit(movie)}
              className="flex-1 rounded bg-amber-500 px-3 py-1.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400 transition-colors"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => onDelete(movie._id)}
              className="flex-1 rounded bg-zinc-800 px-3 py-1.5 text-sm font-semibold text-red-400 hover:bg-red-600 hover:text-white transition-colors"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
