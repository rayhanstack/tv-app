// src/pages/RecentPage.tsx

import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ClockIcon, TrashIcon, PlayCircleIcon } from '@heroicons/react/24/outline';
import EmptyState from '@/components/ui/EmptyState';
import LiveBadge from '@/components/ui/LiveBadge';
import FavoriteButton from '@/components/ui/FavoriteButton';
import { getChannelById } from '@/data/channels';
import { getCategoryColor } from '@/utils';
import { formatWatchedTime } from '@/utils';
import { useAppStore } from '@/store/useAppStore';
import { useScrollTop } from '@/hooks';

export default function RecentPage() {
  useScrollTop();
  const { recentlyWatched, clearRecentlyWatched } = useAppStore();

  const recentChannels = useMemo(
    () =>
      recentlyWatched
        .map((r) => {
          const ch = getChannelById(r.channelId);
          return ch ? { channel: ch, watchedAt: r.watchedAt } : null;
        })
        .filter(Boolean) as { channel: NonNullable<ReturnType<typeof getChannelById>>; watchedAt: string }[],
    [recentlyWatched]
  );

  return (
    <div className="mx-auto max-w-screen-2xl animate-fade-in px-4 pt-24 pb-16 md:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-700">
              <ClockIcon className="h-5 w-5 text-gray-300" />
            </div>
            <h1 className="font-display text-3xl font-extrabold text-white md:text-4xl">
              Recently Watched
            </h1>
          </div>
          <p className="mt-1 pl-1 text-sm text-gray-400">
            {recentChannels.length} channel{recentChannels.length !== 1 ? 's' : ''} in history
          </p>
        </div>

        {recentChannels.length > 0 && (
          <button
            onClick={clearRecentlyWatched}
            className="flex items-center gap-2 rounded-full border border-surface-600 bg-surface-800 px-4 py-2 text-sm font-medium text-gray-400 transition-all hover:border-brand-500 hover:text-white"
          >
            <TrashIcon className="h-4 w-4" />
            Clear History
          </button>
        )}
      </div>

      {recentChannels.length > 0 ? (
        <div className="space-y-3">
          {recentChannels.map(({ channel, watchedAt }, idx) => (
            <div
              key={`${channel.id}-${idx}`}
              className="group flex items-center gap-4 rounded-2xl bg-surface-800 p-4 transition-all hover:bg-surface-700"
            >
              {/* Index */}
              <span className="hidden w-6 flex-shrink-0 text-center text-sm font-mono text-gray-600 md:block">
                {idx + 1}
              </span>

              {/* Logo */}
              <img
                src={channel.logo}
                alt={channel.name}
                className="h-14 w-14 flex-shrink-0 rounded-xl object-cover shadow-md"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    `https://placehold.co/120x120/1a2332/ff2020?text=${encodeURIComponent(channel.name.slice(0, 3))}&font=syne`;
                }}
              />

              {/* Info */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-bold text-white">{channel.name}</h3>
                  <LiveBadge size="sm" />
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs">
                  <span className={`rounded-full px-2 py-0.5 ${getCategoryColor(channel.category)}`}>
                    {channel.category}
                  </span>
                  <span className="text-gray-500">{channel.language}</span>
                  <span className="text-gray-500">{channel.country}</span>
                </div>
                <p className="mt-1.5 flex items-center gap-1 text-xs text-gray-500">
                  <ClockIcon className="h-3.5 w-3.5" />
                  {formatWatchedTime(watchedAt)}
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-shrink-0 items-center gap-2">
                <FavoriteButton channelId={channel.id} size="sm" />
                <Link
                  to={`/watch/${channel.id}`}
                  className="flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-brand-500 opacity-0 group-hover:opacity-100"
                >
                  <PlayCircleIcon className="h-4 w-4" />
                  Watch
                </Link>
                <Link
                  to={`/watch/${channel.id}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-600 text-white transition-all hover:bg-brand-600 md:hidden"
                  aria-label="Watch"
                >
                  <PlayCircleIcon className="h-5 w-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<ClockIcon className="h-10 w-10" />}
          title="No watch history"
          description="Channels you watch will appear here for quick replay access."
          action={
            <Link
              to="/"
              className="rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand-500"
            >
              Go to Home
            </Link>
          }
        />
      )}
    </div>
  );
}
