// src/components/layout/Footer.tsx

import { Link } from 'react-router-dom';
import { PlayCircleIcon } from '@heroicons/react/24/outline';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-surface-700/50 bg-surface-950 px-6 py-10 md:px-12">
      <div className="mx-auto max-w-screen-2xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="space-y-2">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-600">
                <PlayCircleIcon className="h-4 w-4 text-white" />
              </div>
              <span className="font-display text-lg font-black text-white">
                Live<span className="text-brand-500">TV</span>
              </span>
            </Link>
            <p className="max-w-xs text-xs text-gray-500 leading-relaxed">
              A personal live TV streaming app for local use. All streams are publicly available demo/test streams.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-gray-500">
            <Link to="/" className="transition-colors hover:text-white">Home</Link>
            <Link to="/browse" className="transition-colors hover:text-white">Browse</Link>
            <Link to="/favorites" className="transition-colors hover:text-white">Favorites</Link>
            <Link to="/recent" className="transition-colors hover:text-white">Recent</Link>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-surface-800 pt-6 text-xs text-gray-600 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} LiveTV — Personal Use Only</p>
          <p>Demo streams for development. No pirated or unauthorized content.</p>
        </div>
      </div>
    </footer>
  );
}
