// src/pages/WatchPage.tsx

import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  GlobeAltIcon,
  LanguageIcon,
  ArrowLeftIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';
import VideoPlayer from '@/components/player/VideoPlayer';
import ChannelCard from '@/components/ChannelCard';
import FavoriteButton from '@/components/ui/FavoriteButton';
import LiveBadge from '@/components/ui/LiveBadge';
import { getChannelById, getRelatedChannels } from '@/data/channels';
import { getCategoryColor, getQualityColor, formatWatchedTime } from '@/utils';
import { useAppStore } from '@/store/useAppStore';
import { useScrollTop } from '@/hooks';

export default function WatchPage() {
  useScrollTop();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addRecentlyWatched, recentlyWatched } = useAppStore();
  const [playerError, setPlayerError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  const channel = getChannelById(Number(id));

  useEffect(() => {
    if (channel) {
      addRecentlyWatched(channel);
      setPlayerError(null);
    }
  }, [channel?.id]); // eslint-disable-line

  if (!channel) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-center">
        <h2 className="font-display text-2xl font-bold text-white">Channel not found</h2>
        <button
          onClick={() => navigate('/browse')}
          className="rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-500"
        >
          Browse Channels
        </button>
      </div>
    );
  }

  const related = getRelatedChannels(channel, 8);

  // Get the recently watched info for this channel
  const recentEntry = recentlyWatched.find((r) => r.channelId === channel.id);

  return (
    <div className="mx-auto max-w-screen-xl animate-fade-in px-4 pt-20 pb-16 md:px-8">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back
      </button>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left: Player + info */}
        <div className="space-y-6 lg:col-span-2">
          {/* Player */}
          <div className="relative">
            {playerError ? (
              <div className="flex aspect-video w-full flex-col items-center justify-center gap-4 rounded-2xl bg-surface-900 text-center">
                <ExclamationTriangleIcon className="h-12 w-12 text-brand-500" />
                <div>
                  <p className="font-display text-lg font-semibold text-white">Stream Error</p>
                  <p className="mt-1 max-w-sm text-sm text-gray-400">{playerError}</p>
                </div>
                <button
                  onClick={() => { setPlayerError(null); setRetryKey((k) => k + 1); }}
                  className="flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-500"
                >
                  <ArrowPathIcon className="h-4 w-4" />
                  Retry
                </button>
              </div>
            ) : (
              <VideoPlayer
                key={channel.id}
                channel={channel}
                onError={setPlayerError}
              />
            )}
          </div>

          {/* Channel info card */}
          <div className="rounded-2xl bg-surface-800 p-6 space-y-4">
            {/* Top row */}
            <div className="flex items-start gap-4">
              <img
                src={channel.logo}
                alt={channel.name}
                className="h-16 w-16 flex-shrink-0 rounded-2xl object-cover shadow-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    `https://placehold.co/120x120/1a2332/ff2020?text=${encodeURIComponent(channel.name.slice(0, 3))}&font=syne`;
                }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <LiveBadge />
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${getCategoryColor(channel.category)}`}>
                    {channel.category}
                  </span>
                  {channel.quality && (
                    <span className={`rounded px-2 py-0.5 text-xs font-bold ${getQualityColor(channel.quality)}`}>
                      {channel.quality}
                    </span>
                  )}
                </div>
                <h1 className="mt-2 font-display text-2xl font-extrabold text-white md:text-3xl">
                  {channel.name}
                </h1>
                <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <LanguageIcon className="h-4 w-4" />
                    {channel.language}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <GlobeAltIcon className="h-4 w-4" />
                    {channel.country}
                  </span>
                  {recentEntry && (
                    <span className="text-gray-500">
                      Last watched {formatWatchedTime(recentEntry.watchedAt)}
                    </span>
                  )}
                </div>
              </div>
              <FavoriteButton channelId={channel.id} size="lg" />
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed text-gray-300">{channel.description}</p>

            {/* Tags */}
            {channel.tags && channel.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {channel.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-surface-700 px-3 py-1 text-xs font-medium text-gray-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Related channels */}
        <div className="space-y-4 lg:col-span-1">
          <h2 className="font-display text-lg font-bold text-white">Related Channels</h2>
          <div className="space-y-3">
            {related.length > 0 ? (
              related.map((ch) => (
                <Link
                  key={ch.id}
                  to={`/watch/${ch.id}`}
                  className="flex items-center gap-3 rounded-xl bg-surface-800 p-3 transition-all hover:bg-surface-700"
                >
                  <img
                    src={ch.logo}
                    alt={ch.name}
                    className="h-12 w-12 flex-shrink-0 rounded-xl object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        `https://placehold.co/120x120/1a2332/ff2020?text=${encodeURIComponent(ch.name.slice(0, 3))}&font=syne`;
                    }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">{ch.name}</p>
                    <p className="text-xs text-gray-500">{ch.language} · {ch.country}</p>
                  </div>
                  <LiveBadge size="sm" />
                </Link>
              ))
            ) : (
              <p className="text-sm text-gray-500">No related channels found.</p>
            )}
          </div>

          {/* Recently watched sidebar */}
          {recentlyWatched.length > 1 && (
            <>
              <h2 className="mt-6 font-display text-lg font-bold text-white">Recently Watched</h2>
              <div className="space-y-3">
                {recentlyWatched
                  .filter((r) => r.channelId !== channel.id)
                  .slice(0, 5)
                  .map((r) => {
                    const ch = getChannelById(r.channelId);
                    if (!ch) return null;
                    return (
                      <Link
                        key={r.channelId}
                        to={`/watch/${ch.id}`}
                        className="flex items-center gap-3 rounded-xl bg-surface-800 p-3 transition-all hover:bg-surface-700"
                      >
                        <img
                          src={ch.logo}
                          alt={ch.name}
                          className="h-10 w-10 flex-shrink-0 rounded-lg object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              `https://placehold.co/120x120/1a2332/ff2020?text=${encodeURIComponent(ch.name.slice(0, 3))}&font=syne`;
                          }}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-white">{ch.name}</p>
                          <p className="text-xs text-gray-500">{formatWatchedTime(r.watchedAt)}</p>
                        </div>
                      </Link>
                    );
                  })}
                <Link
                  to="/recent"
                  className="block text-center text-xs font-medium text-brand-400 hover:text-brand-300"
                >
                  View all history →
                </Link>
              </div>
            </>
          )}
        </div>
      </div>

      {/* More from this category row */}
      {related.length > 0 && (
        <section className="mt-12 space-y-4">
          <h2 className="font-display text-xl font-bold text-white">
            More {channel.category}
          </h2>
          <div className="flex flex-wrap gap-4">
            {related.map((ch) => (
              <ChannelCard key={ch.id} channel={ch} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
