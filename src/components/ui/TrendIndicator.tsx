import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { formatPercent } from '@/lib/formatters';

interface TrendIndicatorProps {
  value: number | null;
}

export function TrendIndicator({ value }: TrendIndicatorProps) {
  if (value === null || value === undefined) {
    return (
      <span className="inline-flex items-center gap-1 text-gray-400">
        <Minus className="w-5 h-5" />
        <span>N/A</span>
      </span>
    );
  }

  const isPositive = value >= 0;
  const Icon = isPositive ? TrendingUp : TrendingDown;
  const colorClass = isPositive ? 'text-emerald-500' : 'text-red-500';

  return (
    <span className={`inline-flex items-center gap-1 ${colorClass}`}>
      <Icon className="w-5 h-5" />
      <span>{formatPercent(value)}</span>
    </span>
  );
}
