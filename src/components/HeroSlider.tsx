// src/components/HeroSlider.tsx

import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PlayIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/solid';
import LiveBadge from './ui/LiveBadge';
import { getCategoryColor } from '@/utils';
import type { Channel } from '@/types';

interface HeroSliderProps {
  channels: Channel[];
}

export default function HeroSlider({ channels }: HeroSliderProps) {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const go = useCallback(
    (idx: number) => {
      if (transitioning) return;
      setTransitioning(true);
      setTimeout(() => {
        setCurrent((idx + channels.length) % channels.length);
        setTransitioning(false);
      }, 300);
    },
    [channels.length, transitioning]
  );

  // Auto-play every 6 s
  useEffect(() => {
    const t = setInterval(() => go(current + 1), 6000);
    return () => clearInterval(t);
  }, [current, go]);

  if (!channels.length) return null;
  const ch = channels[current];

  // Generate a rich gradient from the channel's position for variety
  const gradients = [
    'from-brand-900/90 via-surface-900/80',
    'from-blue-900/90 via-surface-900/80',
    'from-purple-900/90 via-surface-900/80',
    'from-green-900/90 via-surface-900/80',
    'from-indigo-900/90 via-surface-900/80',
  ];
  const grad = gradients[current % gradients.length];

  return (
    <section className="relative h-[60vh] min-h-[440px] overflow-hidden bg-surface-950 md:h-[72vh]">
      {/* Background gradient layer */}
      <div
        className={`absolute inset-0 bg-gradient-to-r ${grad} to-surface-950 transition-opacity duration-500 ${
          transitioning ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Abstract noise / pattern overlay */}
      <div className="absolute inset-0 opacity-20 bg-noise" />

      {/* Large blurred logo as background art */}
      <div
        className={`absolute -right-16 top-1/2 -translate-y-1/2 transition-all duration-700 ${
          transitioning ? 'opacity-0 translate-x-8' : 'opacity-30'
        }`}
      >
        <img
          src={ch.logo}
          alt=""
          aria-hidden
          className="h-[360px] w-[360px] rounded-3xl object-cover blur-3xl"
        />
      </div>

      {/* Content */}
      <div
        className={`relative flex h-full flex-col justify-end px-6 pb-12 md:px-16 md:pb-16 transition-all duration-500 ${
          transitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
        }`}
      >
        <div className="max-w-2xl space-y-4">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-3">
            <LiveBadge />
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${getCategoryColor(ch.category)}`}>
              {ch.category}
            </span>
            {ch.quality && (
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                {ch.quality}
              </span>
            )}
          </div>

          {/* Channel info */}
          <div className="flex items-center gap-4">
            <img
              src={ch.logo}
              alt={ch.name}
              className="h-16 w-16 rounded-2xl object-cover shadow-2xl ring-2 ring-white/10 md:h-20 md:w-20"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  `https://placehold.co/120x120/1a2332/ff2020?text=${encodeURIComponent(ch.name.slice(0, 3))}&font=syne`;
              }}
            />
            <div>
              <h1 className="font-display text-3xl font-extrabold text-white drop-shadow-lg md:text-5xl">
                {ch.name}
              </h1>
              <p className="mt-1 text-sm text-gray-400">
                {ch.language} · {ch.country}
              </p>
            </div>
          </div>

          <p className="max-w-lg text-sm leading-relaxed text-gray-300 md:text-base">
            {ch.description}
          </p>

          {/* CTA */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => navigate(`/watch/${ch.id}`)}
              className="flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3 font-display font-semibold text-white shadow-lg shadow-brand-900/50 transition-all duration-200 hover:bg-brand-500 hover:scale-105 active:scale-95"
            >
              <PlayIcon className="h-5 w-5" />
              Watch Now
            </button>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={() => go(current - 1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-all hover:bg-black/60 hover:scale-110 md:left-8"
        aria-label="Previous"
      >
        <ChevronLeftIcon className="h-5 w-5" />
      </button>
      <button
        onClick={() => go(current + 1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-all hover:bg-black/60 hover:scale-110 md:right-8"
        aria-label="Next"
      >
        <ChevronRightIcon className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
        {channels.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? 'w-8 bg-brand-500' : 'w-1.5 bg-white/30 hover:bg-white/60'
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-surface-950 to-transparent" />
    </section>
  );
}
