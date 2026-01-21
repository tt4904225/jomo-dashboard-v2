import { OrderRow } from '@/types/order';
import { parseOrderDate } from './sheets-parser';

/**
 * Retourne la date d'hier (à minuit)
 */
export function getYesterday(): Date {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  yesterday.setHours(0, 0, 0, 0);
  return yesterday;
}

/**
 * Retourne la même journée il y a 7 jours
 */
export function getLastWeekSameDay(date: Date): Date {
  const lastWeek = new Date(date);
  lastWeek.setDate(lastWeek.getDate() - 7);
  return lastWeek;
}

/**
 * Retourne samedi et dimanche de la semaine précédente
 */
export function getLastWeekend(): { saturday: Date; sunday: Date } {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 = dimanche, 1 = lundi, ...

  // Si on est lundi (1), samedi était il y a 2 jours, dimanche hier
  const saturday = new Date(today);
  saturday.setDate(today.getDate() - dayOfWeek - 1); // samedi = -2 si lundi
  saturday.setHours(0, 0, 0, 0);

  const sunday = new Date(saturday);
  sunday.setDate(saturday.getDate() + 1);

  return { saturday, sunday };
}

/**
 * Vérifie si deux dates sont le même jour
 */
function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

/**
 * Calcule le CA pour une date spécifique
 */
export function computeDayRevenue(rows: OrderRow[], targetDate: Date): number {
  const uniqueOrders = new Map<string, number>();

  for (const row of rows) {
    try {
      const orderDate = parseOrderDate(row.date);
      if (isSameDay(orderDate, targetDate)) {
        if (!uniqueOrders.has(row.order_id)) {
          uniqueOrders.set(row.order_id, row.total_ttc);
        }
      }
    } catch {
      // Ignorer les dates invalides
    }
  }

  return [...uniqueOrders.values()].reduce((a, b) => a + b, 0);
}

/**
 * Calcule le nombre de commandes pour une date spécifique
 */
export function computeDayOrders(rows: OrderRow[], targetDate: Date): number {
  const uniqueOrderIds = new Set<string>();

  for (const row of rows) {
    try {
      const orderDate = parseOrderDate(row.date);
      if (isSameDay(orderDate, targetDate)) {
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
export function computeEvolution(current: number, previous: number): number | null {
  if (previous === 0) return null;
  return ((current - previous) / previous) * 100;
}
