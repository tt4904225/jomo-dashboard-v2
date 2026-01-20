import { OrderRow } from '@/types/order';
import { KPIData } from '@/types/kpi';
import { parseOrderDate } from './sheets-parser';

/**
 * Calcul optimisé en une seule passe O(n)
 */
export function computeAllKPIs(rows: OrderRow[]): KPIData {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const previousYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  // Maps pour dédupliquer et agréger
  const currentOrders = new Map<string, number>();
  const previousOrders = new Map<string, number>();
  const productSales = new Map<string, number>();

  for (const row of rows) {
    try {
      const orderDate = parseOrderDate(row.date);
      const orderMonth = orderDate.getMonth();
      const orderYear = orderDate.getFullYear();

      // Mois en cours
      if (orderMonth === currentMonth && orderYear === currentYear) {
        // Dédupliquer par order_id pour le CA (éviter double-comptage)
        if (!currentOrders.has(row.order_id)) {
          currentOrders.set(row.order_id, row.total_ttc);
        }
        // Agréger par produit (toutes les lignes comptent)
        if (row.article_title) {
          const currentQty = productSales.get(row.article_title) || 0;
          productSales.set(row.article_title, currentQty + row.article_quantity);
        }
      }
      // Mois précédent
      else if (orderMonth === previousMonth && orderYear === previousYear) {
        if (!previousOrders.has(row.order_id)) {
          previousOrders.set(row.order_id, row.total_ttc);
        }
      }
    } catch {
      // Ignorer les lignes avec dates invalides
      console.warn('Ligne ignorée - date invalide:', row.date);
    }
  }

  // Calculs finaux
  const monthlyRevenue = [...currentOrders.values()].reduce((a, b) => a + b, 0);
  const orderCount = currentOrders.size;
  const previousRevenue = [...previousOrders.values()].reduce((a, b) => a + b, 0);

  // Évolution en pourcentage
  const evolutionPercent = previousRevenue > 0
    ? ((monthlyRevenue - previousRevenue) / previousRevenue) * 100
    : null;

  // Top produit
  let topProduct: { name: string; quantity: number } | null = null;
  if (productSales.size > 0) {
    const sorted = [...productSales.entries()].sort((a, b) => b[1] - a[1]);
    topProduct = { name: sorted[0][0], quantity: sorted[0][1] };
  }

  // Formater le nom du mois en français
  const monthNames = [
    'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
    'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
  ];

  return {
    monthlyRevenue,
    orderCount,
    evolutionPercent,
    topProduct,
    lastUpdated: new Date().toISOString(),
    currentMonth: `${monthNames[currentMonth]} ${currentYear}`,
  };
}

/**
 * Calcule le CA pour un mois donné
 */
export function computeMonthlyRevenue(rows: OrderRow[], month: number, year: number): number {
  const uniqueOrders = new Map<string, number>();

  for (const row of rows) {
    try {
      const date = parseOrderDate(row.date);
      if (date.getMonth() === month && date.getFullYear() === year) {
        if (!uniqueOrders.has(row.order_id)) {
          uniqueOrders.set(row.order_id, row.total_ttc);
        }
      }
    } catch {
      // Ignorer
    }
  }

  return [...uniqueOrders.values()].reduce((a, b) => a + b, 0);
}

/**
 * Calcule le nombre de commandes pour un mois donné
 */
export function computeOrderCount(rows: OrderRow[], month: number, year: number): number {
  const uniqueOrderIds = new Set<string>();

  for (const row of rows) {
    try {
      const date = parseOrderDate(row.date);
      if (date.getMonth() === month && date.getFullYear() === year) {
        uniqueOrderIds.add(row.order_id);
      }
    } catch {
      // Ignorer
    }
  }

  return uniqueOrderIds.size;
}

/**
 * Calcule l'évolution en pourcentage
 */
export function computeEvolutionPercent(
  currentValue: number,
  previousValue: number
): number | null {
  if (previousValue === 0) return null;
  return ((currentValue - previousValue) / previousValue) * 100;
}

/**
 * Identifie le top produit pour un mois donné
 */
export function computeTopProduct(
  rows: OrderRow[],
  month: number,
  year: number
): { name: string; quantity: number } | null {
  const productSales = new Map<string, number>();

  for (const row of rows) {
    try {
      const date = parseOrderDate(row.date);
      if (date.getMonth() === month && date.getFullYear() === year) {
        if (row.article_title) {
          const current = productSales.get(row.article_title) || 0;
          productSales.set(row.article_title, current + row.article_quantity);
        }
      }
    } catch {
      // Ignorer
    }
  }

  if (productSales.size === 0) return null;

  const sorted = [...productSales.entries()].sort((a, b) => b[1] - a[1]);
  return { name: sorted[0][0], quantity: sorted[0][1] };
}
