// src/components/ChannelRow.tsx

import { useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, ArrowRightIcon } from '@heroicons/react/24/solid';
import { Link } from 'react-router-dom';
import ChannelCard from './ChannelCard';
import type { Channel } from '@/types';

interface ChannelRowProps {
  title: string;
  channels: Channel[];
  viewAllLink?: string;
}

export default function ChannelRow({ title, channels, viewAllLink }: ChannelRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = 500;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  if (!channels.length) return null;

  return (
    <section className="group/row space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between px-1">
        <h2 className="font-display text-lg font-bold text-white md:text-xl">{title}</h2>
        <div className="flex items-center gap-2">
          {viewAllLink && (
            <Link
              to={viewAllLink}
              className="flex items-center gap-1 text-xs font-medium text-gray-400 transition-colors hover:text-brand-400"
            >
              See all <ArrowRightIcon className="h-3 w-3" />
            </Link>
          )}
          <button
            onClick={() => scroll('left')}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-700 text-gray-400 opacity-0 transition-all hover:bg-surface-600 hover:text-white group-hover/row:opacity-100"
            aria-label="Scroll left"
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-700 text-gray-400 opacity-0 transition-all hover:bg-surface-600 hover:text-white group-hover/row:opacity-100"
            aria-label="Scroll right"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scrollable row */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {channels.map((channel) => (
          <div key={channel.id} className="flex-shrink-0">
            <ChannelCard channel={channel} />
          </div>
        ))}
      </div>
    </section>
  );
}
