// src/pages/BrowsePage.tsx

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';
import SearchBar from '@/components/ui/SearchBar';
import CategoryTabs from '@/components/ui/CategoryTabs';
import ChannelCardGrid from '@/components/ChannelCardGrid';
import EmptyState from '@/components/ui/EmptyState';
import { channels } from '@/data/channels';
import { filterChannels } from '@/utils';
import { useAppStore } from '@/store/useAppStore';
import { useDebounce, useScrollTop } from '@/hooks';
import type { ChannelCategory } from '@/types';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const PAGE_SIZE = 24;

export default function BrowsePage() {
  useScrollTop();
  const [searchParams] = useSearchParams();
  const { filters, setQuery, setCategory, setSortOrder } = useAppStore();
  const [page, setPage] = useState(1);

  // Sync URL params on mount
  useEffect(() => {
    const q = searchParams.get('q');
    const cat = searchParams.get('category');
    if (q) setQuery(q);
    if (cat) setCategory(cat as ChannelCategory);
  }, []); // eslint-disable-line

  const debouncedQuery = useDebounce(filters.query, 250);

  const filtered = useMemo(
    () => filterChannels(channels, debouncedQuery, filters.category, filters.sortOrder),
    [debouncedQuery, filters.category, filters.sortOrder]
  );

  const paginated = useMemo(() => filtered.slice(0, page * PAGE_SIZE), [filtered, page]);
  const hasMore = paginated.length < filtered.length;

  // Reset page on filter change
  useEffect(() => {
    setPage(1);
  }, [debouncedQuery, filters.category, filters.sortOrder]);

  return (
    <div className="mx-auto max-w-screen-2xl animate-fade-in px-4 pt-24 pb-16 md:px-8">
      {/* Header */}
      <div className="mb-8 space-y-1">
        <h1 className="font-display text-3xl font-extrabold text-white md:text-4xl">
          Browse Channels
        </h1>
        <p className="text-sm text-gray-400">
          {filtered.length} channel{filtered.length !== 1 ? 's' : ''} available
        </p>
      </div>

      {/* Controls */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar
            value={filters.query}
            onChange={setQuery}
            className="flex-1"
          />
          {/* Sort */}
          <div className="flex items-center gap-2">
            <AdjustmentsHorizontalIcon className="h-4 w-4 flex-shrink-0 text-gray-500" />
            <select
              value={filters.sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'default' | 'az' | 'za')}
              className="rounded-xl border border-surface-600 bg-surface-800 px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500"
            >
              <option value="default">Default</option>
              <option value="az">A → Z</option>
              <option value="za">Z → A</option>
            </select>
          </div>
        </div>

        {/* Category tabs */}
        <CategoryTabs selected={filters.category} onChange={setCategory} />
      </div>

      {/* Grid */}
      {paginated.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
            {paginated.map((ch) => (
              <ChannelCardGrid key={ch.id} channel={ch} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-10 flex justify-center">
              <button
                onClick={() => setPage((p) => p + 1)}
                className="rounded-full border border-surface-600 bg-surface-800 px-8 py-3 text-sm font-semibold text-white transition-all hover:bg-surface-700 hover:border-brand-500"
              >
                Load More ({filtered.length - paginated.length} remaining)
              </button>
            </div>
          )}
        </>
      ) : (
        <EmptyState
          icon={<MagnifyingGlassIcon className="h-10 w-10" />}
          title="No channels found"
          description={`No channels match "${filters.query || filters.category}". Try a different search or category.`}
          action={
            <button
              onClick={() => { setQuery(''); setCategory('All'); }}
              className="rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand-500"
            >
              Clear filters
            </button>
          }
        />
      )}
    </div>
  );
}
