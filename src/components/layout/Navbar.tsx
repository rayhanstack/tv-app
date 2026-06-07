// src/components/layout/Navbar.tsx

import { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  TvIcon,
  MagnifyingGlassIcon,
  HeartIcon,
  ClockIcon,
  Bars3Icon,
  XMarkIcon,
  PlayCircleIcon,
} from '@heroicons/react/24/outline';
import { useAppStore } from '@/store/useAppStore';

const links = [
  { to: '/',        label: 'Home',     icon: TvIcon },
  { to: '/browse',  label: 'Browse',   icon: MagnifyingGlassIcon },
  { to: '/favorites', label: 'Favorites', icon: HeartIcon },
  { to: '/recent',  label: 'Recent',   icon: ClockIcon },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const navigate = useNavigate();
  const favorites = useAppStore((s) => s.favorites);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/browse?q=${encodeURIComponent(searchInput.trim())}`);
      setSearchOpen(false);
      setSearchInput('');
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-surface-950/95 shadow-lg shadow-black/40 backdrop-blur-md'
            : 'bg-gradient-to-b from-black/80 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-screen-2xl items-center gap-6 px-4 md:px-8">
          {/* Logo */}
          <Link to="/" className="flex flex-shrink-0 items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 shadow-lg shadow-brand-900/50 transition-transform group-hover:scale-110">
              <PlayCircleIcon className="h-5 w-5 text-white" />
            </div>
            <span className="font-display text-xl font-black tracking-tight text-white">
              Live<span className="text-brand-500">TV</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden flex-1 items-center gap-1 md:flex">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-surface-700/80 text-white'
                      : 'text-gray-400 hover:bg-surface-800/60 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
                {label === 'Favorites' && favorites.length > 0 && (
                  <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">
                    {favorites.length}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right actions */}
          <div className="ml-auto flex items-center gap-2">
            {/* Search toggle */}
            <button
              onClick={() => setSearchOpen((o) => !o)}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-800/60 text-gray-400 transition-all hover:bg-surface-700 hover:text-white"
              aria-label="Search"
            >
              <MagnifyingGlassIcon className="h-5 w-5" />
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-800/60 text-gray-400 transition-all hover:bg-surface-700 hover:text-white md:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Search bar expand */}
        {searchOpen && (
          <div className="border-t border-surface-700/50 bg-surface-950/95 px-4 py-3 backdrop-blur-md md:px-8">
            <form onSubmit={handleSearch} className="mx-auto max-w-2xl">
              <input
                autoFocus
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search channels, categories, countries..."
                className="w-full rounded-2xl border border-surface-600 bg-surface-800 py-3 px-5 text-sm text-white placeholder-gray-500 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              />
            </form>
          </div>
        )}
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden" onClick={() => setMobileOpen(false)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <nav
            className="absolute left-0 top-16 w-64 rounded-br-2xl bg-surface-900 p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-surface-700 text-white'
                      : 'text-gray-400 hover:bg-surface-800 hover:text-white'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                {label}
                {label === 'Favorites' && favorites.length > 0 && (
                  <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">
                    {favorites.length}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
