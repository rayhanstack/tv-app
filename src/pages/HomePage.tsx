// src/pages/HomePage.tsx

import { useMemo } from 'react';
import HeroSlider from '@/components/HeroSlider';
import ChannelRow from '@/components/ChannelRow';
import { channels, getFeaturedChannels, getChannelsByCategory } from '@/data/channels';
import { ALL_CATEGORIES } from '@/types';
import { useScrollTop } from '@/hooks';

export default function HomePage() {
  useScrollTop();

  const featured = useMemo(() => getFeaturedChannels(), []);

  const categoryRows = useMemo(() =>
    ALL_CATEGORIES.map((cat) => ({
      category: cat,
      channels: getChannelsByCategory(cat),
    })).filter((r) => r.channels.length > 0),
    []
  );

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <HeroSlider channels={featured} />

      {/* Category rows */}
      <div className="mx-auto max-w-screen-2xl space-y-10 px-4 py-12 md:px-8">
        {/* All channels row */}
        <ChannelRow
          title="🔥 Trending Now"
          channels={channels.slice(0, 12)}
          viewAllLink="/browse"
        />

        {categoryRows.map(({ category, channels: catChannels }) => (
          <ChannelRow
            key={category}
            title={category}
            channels={catChannels}
            viewAllLink={`/browse?category=${encodeURIComponent(category)}`}
          />
        ))}
      </div>
    </div>
  );
}
