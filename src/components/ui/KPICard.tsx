import { ReactNode } from 'react';

export type KPICardVariant = 'revenue' | 'orders' | 'trend' | 'product';

interface KPICardProps {
  label: string;
  value: ReactNode;
  variant: KPICardVariant;
  sublabel?: string;
}

export function KPICard({ label, value, variant, sublabel }: KPICardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 md:p-6">
      <p className="text-xs md:text-sm font-medium text-gray-500 uppercase tracking-wide">
        {label}
      </p>
      <p className={`mt-2 text-2xl md:text-3xl font-bold ${getValueColor(variant)}`}>
        {value ?? 'N/A'}
      </p>
      {sublabel && (
        <p className="mt-1 text-xs md:text-sm text-gray-500">{sublabel}</p>
      )}
    </div>
  );
}

function getValueColor(variant: KPICardVariant): string {
  switch (variant) {
    case 'revenue':
      return 'text-gray-900';
    case 'orders':
      return 'text-gray-900';
    case 'trend':
      return 'text-gray-900';
    case 'product':
      return 'text-gray-900';
    default:
      return 'text-gray-900';
  }
}
