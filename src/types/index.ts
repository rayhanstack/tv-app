// src/types/index.ts

export interface Channel {
  id: number;
  name: string;
  category: ChannelCategory;
  language: string;
  country: string;
  logo: string;
  streamUrl: string;
  streamType: 'hls' | 'mp4' | 'dash';
  featured: boolean;
  description: string;
  tags?: string[];
  quality?: 'SD' | 'HD' | '4K';
}

export type ChannelCategory =
  | 'Bangla TV'
  | 'English TV'
  | 'Hindi TV'
  | 'Sports'
  | 'News'
  | 'Entertainment'
  | 'Movies'
  | 'Music'
  | 'Bangla Music'
  | 'Kids'
  | 'Documentary'
  | 'Religious'
  | 'International';

export const ALL_CATEGORIES: ChannelCategory[] = [
  'Bangla TV',
  'English TV',
  'Hindi TV',
  'Sports',
  'News',
  'Entertainment',
  'Movies',
  'Music',
  'Bangla Music',
  'Kids',
  'Documentary',
  'Religious',
  'International',
];

export interface RecentlyWatched {
  channelId: number;
  watchedAt: string; // ISO date string
}

export interface SearchFilters {
  query: string;
  category: ChannelCategory | 'All';
  sortOrder: 'default' | 'az' | 'za';
}

export interface PlayerState {
  isPlaying: boolean;
  isBuffering: boolean;
  hasError: boolean;
  errorMessage?: string;
  volume: number;
  isMuted: boolean;
  isFullscreen: boolean;
}
