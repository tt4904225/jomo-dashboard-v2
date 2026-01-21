/**
 * Formate un montant en euros
 * @example formatCurrency(4250.5) → "4 250 €"
 */
export function formatCurrency(value: number | null | undefined): string {
  if (value === null || value === undefined) return 'N/A';

  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Formate un pourcentage avec signe
 * @example formatPercent(12.5) → "+12,5 %"
 * @example formatPercent(-8.3) → "-8,3 %"
 */
export function formatPercent(value: number | null | undefined): string {
  if (value === null || value === undefined) return 'N/A';

  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(1).replace('.', ',')} %`;
}

/**
 * Formate le nombre de commandes
 * @example formatOrderCount(47) → "47 commandes"
 */
export function formatOrderCount(value: number | null | undefined): string {
  if (value === null || value === undefined) return 'N/A';

  const label = value === 1 ? 'commande' : 'commandes';
  return `${value} ${label}`;
}
