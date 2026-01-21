import { KPIData } from '@/types/kpi';
import { KPICard } from '@/components/ui/KPICard';
import { TrendIndicator } from '@/components/ui/TrendIndicator';
import { formatCurrency, formatOrderCount } from '@/lib/formatters';

interface KPIGridProps {
  data: KPIData;
}

export function KPIGrid({ data }: KPIGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
      {/* CA du mois */}
      <KPICard
        label="CA du mois"
        value={formatCurrency(data.monthlyRevenue)}
        variant="revenue"
        sublabel={data.currentMonth}
      />

      {/* Nombre de commandes */}
      <KPICard
        label="Commandes"
        value={formatOrderCount(data.orderCount)}
        variant="orders"
        sublabel={data.currentMonth}
      />

      {/* Évolution vs M-1 */}
      <KPICard
        label="Évolution vs M-1"
        value={<TrendIndicator value={data.evolutionPercent} />}
        variant="trend"
      />

      {/* Top produit */}
      <KPICard
        label="Top produit"
        value={data.topProduct?.name ?? 'N/A'}
        variant="product"
        sublabel={data.topProduct ? `${data.topProduct.quantity} vendus` : undefined}
      />
    </div>
  );
}
