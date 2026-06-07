// src/components/ui/CategoryTabs.tsx

import { ALL_CATEGORIES } from '@/types';
import type { ChannelCategory } from '@/types';

interface CategoryTabsProps {
  selected: ChannelCategory | 'All';
  onChange: (cat: ChannelCategory | 'All') => void;
}

const tabs: (ChannelCategory | 'All')[] = ['All', ...ALL_CATEGORIES];

export default function CategoryTabs({ selected, onChange }: CategoryTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`flex-shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
            selected === tab
              ? 'bg-brand-600 text-white shadow-md shadow-brand-900/40'
              : 'bg-surface-700 text-gray-400 hover:bg-surface-600 hover:text-white'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
