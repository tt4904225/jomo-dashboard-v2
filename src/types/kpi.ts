/** Réponse API /api/kpis */
export interface KPIData {
  monthlyRevenue: number;
  orderCount: number;
  evolutionPercent: number | null; // null si M-1 n'a pas de données
  topProduct: {
    name: string;
    quantity: number;
  } | null;
  lastUpdated: string;
  currentMonth: string;
}
