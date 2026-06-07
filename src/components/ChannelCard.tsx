// src/components/ChannelCard.tsx

import { useNavigate } from 'react-router-dom';
import { PlayCircleIcon } from '@heroicons/react/24/solid';
import LiveBadge from './ui/LiveBadge';
import FavoriteButton from './ui/FavoriteButton';
import { getCategoryColor, getQualityColor } from '@/utils';
import type { Channel } from '@/types';

interface ChannelCardProps {
  channel: Channel;
  size?: 'sm' | 'md' | 'lg';
}

export default function ChannelCard({ channel, size = 'md' }: ChannelCardProps) {
  const navigate = useNavigate();

  const handleClick = () => navigate(`/watch/${channel.id}`);

  const isLg = size === 'lg';
  const isSm = size === 'sm';

  return (
    <div
      onClick={handleClick}
      className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-surface-800 transition-all duration-300 hover:scale-[1.03] hover:bg-surface-700 hover:shadow-2xl hover:shadow-black/50 ${
        isLg ? 'w-56' : isSm ? 'w-36' : 'w-44'
      }`}
    >
      {/* Thumbnail area */}
      <div className={`relative overflow-hidden ${isLg ? 'aspect-video' : 'aspect-video'}`}>
        {/* Gradient background as thumbnail */}
        <div className="absolute inset-0 bg-gradient-to-br from-surface-600 to-surface-900" />

        {/* Logo centered */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src={channel.logo}
            alt={channel.name}
            className="h-16 w-16 rounded-xl object-cover shadow-lg transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                `https://placehold.co/120x120/1a2332/ff2020?text=${encodeURIComponent(channel.name.slice(0, 3))}&font=syne`;
            }}
          />
        </div>

        {/* Overlay on hover */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <PlayCircleIcon className="h-12 w-12 text-white drop-shadow-lg" />
        </div>

        {/* LIVE badge */}
        <div className="absolute left-2 top-2">
          <LiveBadge size="sm" />
        </div>

        {/* Quality badge */}
        {channel.quality && (
          <div
            className={`absolute right-2 top-2 rounded px-1.5 py-0.5 text-[9px] font-bold ${getQualityColor(channel.quality)}`}
          >
            {channel.quality}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex items-start gap-2.5 p-3">
        <img
          src={channel.logo}
          alt={channel.name}
          className="h-9 w-9 flex-shrink-0 rounded-lg object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              `https://placehold.co/120x120/1a2332/ff2020?text=${encodeURIComponent(channel.name.slice(0, 3))}&font=syne`;
          }}
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-sm font-semibold text-white leading-snug">
            {channel.name}
          </p>
          <span
            className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${getCategoryColor(channel.category)}`}
          >
            {channel.category}
          </span>
        </div>
        <FavoriteButton channelId={channel.id} size="sm" />
      </div>
    </div>
  );
}
