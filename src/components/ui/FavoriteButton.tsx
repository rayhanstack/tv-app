// src/components/ui/FavoriteButton.tsx

import { HeartIcon } from '@heroicons/react/24/solid';
import { HeartIcon as HeartOutlineIcon } from '@heroicons/react/24/outline';
import { useAppStore } from '@/store/useAppStore';

interface FavoriteButtonProps {
  channelId: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function FavoriteButton({
  channelId,
  size = 'md',
  className = '',
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useAppStore();
  const fav = isFavorite(channelId);

  const sizeMap = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  };

  const btnMap = {
    sm: 'p-1.5',
    md: 'p-2',
    lg: 'p-2.5',
  };

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(channelId);
      }}
      aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
      className={`group flex items-center justify-center rounded-full transition-all duration-200 ${btnMap[size]} ${
        fav
          ? 'bg-brand-600/20 text-brand-400 hover:bg-brand-600/30'
          : 'bg-surface-700/80 text-gray-400 hover:bg-surface-600 hover:text-white'
      } ${className}`}
    >
      {fav ? (
        <HeartIcon className={`${sizeMap[size]} transition-transform group-hover:scale-110`} />
      ) : (
        <HeartOutlineIcon className={`${sizeMap[size]} transition-transform group-hover:scale-110`} />
      )}
    </button>
  );
}
