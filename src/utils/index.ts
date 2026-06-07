// src/utils/index.ts

import type { Channel, ChannelCategory } from '@/types';

/** Format an ISO date string for display */
export function formatWatchedTime(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60_000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/** Filter and sort channels */
export function filterChannels(
  channels: Channel[],
  query: string,
  category: ChannelCategory | 'All',
  sortOrder: 'default' | 'az' | 'za'
): Channel[] {
  let result = [...channels];

  if (query.trim()) {
    const q = query.toLowerCase();
    result = result.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        c.language.toLowerCase().includes(q)
    );
  }

  if (category !== 'All') {
    result = result.filter((c) => c.category === category);
  }

  if (sortOrder === 'az') {
    result.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOrder === 'za') {
    result.sort((a, b) => b.name.localeCompare(a.name));
  }

  return result;
}

/** Category colors for badges */
export const categoryColors: Record<string, string> = {
  'Bangla TV':     'bg-red-500/20 text-red-400 border border-red-500/30',
  'English TV':    'bg-blue-500/20 text-blue-400 border border-blue-500/30',
  'Hindi TV':      'bg-orange-500/20 text-orange-400 border border-orange-500/30',
  'Sports':        'bg-green-500/20 text-green-400 border border-green-500/30',
  'News':          'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30',
  'Entertainment': 'bg-pink-500/20 text-pink-400 border border-pink-500/30',
  'Movies':        'bg-purple-500/20 text-purple-400 border border-purple-500/30',
  'Music':         'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30',
  'Kids':          'bg-lime-500/20 text-lime-400 border border-lime-500/30',
  'Documentary':   'bg-sky-500/20 text-sky-400 border border-sky-500/30',
  'Religious':     'bg-teal-500/20 text-teal-400 border border-teal-500/30',
  'International': 'bg-violet-500/20 text-violet-400 border border-violet-500/30',
};

export const getCategoryColor = (cat: string): string =>
  categoryColors[cat] ?? 'bg-gray-500/20 text-gray-400 border border-gray-500/30';

/** Quality badge colors */
export const qualityColors: Record<string, string> = {
  SD:  'bg-gray-700 text-gray-300',
  HD:  'bg-blue-600 text-white',
  '4K': 'bg-brand-600 text-white',
};

export const getQualityColor = (q?: string): string =>
  q ? (qualityColors[q] ?? 'bg-gray-700 text-gray-300') : '';
