// src/components/ui/LiveBadge.tsx

interface LiveBadgeProps {
  size?: 'sm' | 'md';
}

export default function LiveBadge({ size = 'md' }: LiveBadgeProps) {
  const text = size === 'sm' ? 'sm' : 'md';
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-brand-600 font-mono font-semibold uppercase tracking-widest text-white ${
        text === 'sm'
          ? 'px-1.5 py-0.5 text-[9px]'
          : 'px-2.5 py-1 text-[10px]'
      }`}
    >
      <span className="inline-block h-1.5 w-1.5 animate-pulse-live rounded-full bg-white" />
      LIVE
    </span>
  );
}
