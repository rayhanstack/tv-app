// src/components/ChannelCardGrid.tsx
// Larger card used in the Browse grid layout

import { useNavigate } from 'react-router-dom';
import { PlayCircleIcon, GlobeAltIcon } from '@heroicons/react/24/solid';
import LiveBadge from './ui/LiveBadge';
import FavoriteButton from './ui/FavoriteButton';
import { getCategoryColor, getQualityColor } from '@/utils';
import type { Channel } from '@/types';

interface ChannelCardGridProps {
  channel: Channel;
}

export default function ChannelCardGrid({ channel }: ChannelCardGridProps) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/watch/${channel.id}`)}
      className="group relative cursor-pointer overflow-hidden rounded-2xl bg-surface-800 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-black/60"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-surface-600 to-surface-900" />
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src={channel.logo}
            alt={channel.name}
            className="h-20 w-20 rounded-2xl object-cover shadow-xl transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                `https://placehold.co/120x120/1a2332/ff2020?text=${encodeURIComponent(channel.name.slice(0, 3))}&font=syne`;
            }}
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <PlayCircleIcon className="h-14 w-14 text-white drop-shadow-lg" />
        </div>
        <div className="absolute left-3 top-3 flex gap-2">
          <LiveBadge size="sm" />
        </div>
        {channel.quality && (
          <span
            className={`absolute right-3 top-3 rounded px-2 py-0.5 text-[10px] font-bold ${getQualityColor(channel.quality)}`}
          >
            {channel.quality}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="flex items-start gap-3">
          <img
            src={channel.logo}
            alt={channel.name}
            className="h-10 w-10 flex-shrink-0 rounded-xl object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                `https://placehold.co/120x120/1a2332/ff2020?text=${encodeURIComponent(channel.name.slice(0, 3))}&font=syne`;
            }}
          />
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-base font-bold text-white">
              {channel.name}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${getCategoryColor(channel.category)}`}>
                {channel.category}
              </span>
              <span className="flex items-center gap-1 text-[10px] text-gray-500">
                <GlobeAltIcon className="h-3 w-3" />
                {channel.language}
              </span>
            </div>
          </div>
          <FavoriteButton channelId={channel.id} size="sm" />
        </div>
      </div>
    </div>
  );
}
