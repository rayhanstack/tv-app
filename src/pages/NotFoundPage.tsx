// src/pages/NotFoundPage.tsx

import { Link } from 'react-router-dom';
import { TvIcon } from '@heroicons/react/24/outline';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center animate-fade-in">
      {/* Big 404 */}
      <div className="relative">
        <p className="select-none font-display text-[160px] font-black leading-none text-surface-800 md:text-[220px]">
          404
        </p>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-brand-600/20 backdrop-blur-sm">
            <TvIcon className="h-12 w-12 text-brand-500" />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h1 className="font-display text-2xl font-extrabold text-white md:text-3xl">
          Channel not found
        </h1>
        <p className="max-w-sm text-gray-400">
          This page doesn't exist or the channel has been moved. Let's get you back on air.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-brand-600 px-7 py-3 font-display font-semibold text-white shadow-lg shadow-brand-900/40 transition-all hover:bg-brand-500 hover:scale-105"
        >
          Go Home
        </Link>
        <Link
          to="/browse"
          className="rounded-full border border-surface-600 bg-surface-800 px-7 py-3 font-display font-semibold text-white transition-all hover:bg-surface-700"
        >
          Browse Channels
        </Link>
      </div>
    </div>
  );
}
