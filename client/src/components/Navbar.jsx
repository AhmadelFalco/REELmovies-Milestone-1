import { Link } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="flex flex-col items-center justify-between gap-3 border-b-2 border-zinc-700 bg-zinc-900 p-4 sm:flex-row sm:px-8">
      <Link to="/" className="text-xl font-bold text-amber-400">
        REELMovies
      </Link>

      <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-zinc-300 sm:gap-6">
        <Link to="/" className="hover:text-amber-400">Discover</Link>
        <Link to="/about" className="hover:text-amber-400">About</Link>

        {user ? (
          <>
            <span className="text-amber-400 font-medium">Hi, {user.name}</span>
            <button
              onClick={onLogout}
              className="rounded bg-zinc-800 px-3 py-1 text-zinc-200 hover:bg-red-600 hover:text-white transition-colors"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-amber-400">Login</Link>
            <Link to="/register" className="hover:text-amber-400">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
