// src/store/useAppStore.ts

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Channel, RecentlyWatched, SearchFilters, ChannelCategory } from '@/types';

const MAX_RECENT = 20;

interface AppState {
  // Favorites
  favorites: number[];
  addFavorite: (id: number) => void;
  removeFavorite: (id: number) => void;
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;

  // Recently Watched
  recentlyWatched: RecentlyWatched[];
  addRecentlyWatched: (channel: Channel) => void;
  clearRecentlyWatched: () => void;

  // Search & Filters
  filters: SearchFilters;
  setQuery: (query: string) => void;
  setCategory: (category: ChannelCategory | 'All') => void;
  setSortOrder: (order: 'default' | 'az' | 'za') => void;
  resetFilters: () => void;
}

const defaultFilters: SearchFilters = {
  query: '',
  category: 'All',
  sortOrder: 'default',
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // ── Favorites ──────────────────────────────────────────
      favorites: [],

      addFavorite: (id) =>
        set((s) => ({ favorites: [...new Set([...s.favorites, id])] })),

      removeFavorite: (id) =>
        set((s) => ({ favorites: s.favorites.filter((f) => f !== id) })),

      toggleFavorite: (id) => {
        if (get().isFavorite(id)) {
          get().removeFavorite(id);
        } else {
          get().addFavorite(id);
        }
      },

      isFavorite: (id) => get().favorites.includes(id),

      // ── Recently Watched ───────────────────────────────────
      recentlyWatched: [],

      addRecentlyWatched: (channel) =>
        set((s) => {
          const filtered = s.recentlyWatched.filter(
            (r) => r.channelId !== channel.id
          );
          const updated: RecentlyWatched[] = [
            { channelId: channel.id, watchedAt: new Date().toISOString() },
            ...filtered,
          ].slice(0, MAX_RECENT);
          return { recentlyWatched: updated };
        }),

      clearRecentlyWatched: () => set({ recentlyWatched: [] }),

      // ── Filters ────────────────────────────────────────────
      filters: defaultFilters,

      setQuery: (query) =>
        set((s) => ({ filters: { ...s.filters, query } })),

      setCategory: (category) =>
        set((s) => ({ filters: { ...s.filters, category } })),

      setSortOrder: (sortOrder) =>
        set((s) => ({ filters: { ...s.filters, sortOrder } })),

      resetFilters: () => set({ filters: defaultFilters }),
    }),
    {
      name: 'livetv-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        favorites: s.favorites,
        recentlyWatched: s.recentlyWatched,
      }),
    }
  )
);
