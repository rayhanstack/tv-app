// src/pages/FavoritesPage.tsx

import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import ChannelCardGrid from '@/components/ChannelCardGrid';
import EmptyState from '@/components/ui/EmptyState';
import { getChannelById } from '@/data/channels';
import { useAppStore } from '@/store/useAppStore';
import { useScrollTop } from '@/hooks';

export default function FavoritesPage() {
  useScrollTop();
  const { favorites } = useAppStore();

  const favChannels = useMemo(
    () =>
      favorites
        .map((id) => getChannelById(id))
        .filter(Boolean) as ReturnType<typeof getChannelById>[],
    [favorites]
  );

  return (
    <div className="mx-auto max-w-screen-2xl animate-fade-in px-4 pt-24 pb-16 md:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600/20">
              <HeartIcon className="h-5 w-5 text-brand-400" />
            </div>
            <h1 className="font-display text-3xl font-extrabold text-white md:text-4xl">
              My Favorites
            </h1>
          </div>
          <p className="mt-1 pl-1 text-sm text-gray-400">
            {favChannels.length} saved channel{favChannels.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {favChannels.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
          {favChannels.map((ch) => ch && <ChannelCardGrid key={ch.id} channel={ch} />)}
        </div>
      ) : (
        <EmptyState
          icon={<HeartIcon className="h-10 w-10" />}
          title="No favorites yet"
          description="Tap the heart icon on any channel to save it here for quick access."
          action={
            <Link
              to="/browse"
              className="flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand-500"
            >
              <MagnifyingGlassIcon className="h-4 w-4" />
              Browse Channels
            </Link>
          }
        />
      )}
    </div>
  );
}
