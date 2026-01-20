/**
 * Parser pour les dates et nombres du Google Sheets
 */

/**
 * Parse une date au format FR (JJ/MM/AAAA) ou ISO
 */
export function parseOrderDate(dateString: string): Date {
  if (!dateString) {
    throw new Error('Date invalide: chaîne vide');
  }

  // Format FR : JJ/MM/AAAA
  const frMatch = dateString.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (frMatch) {
    const [, day, month, year] = frMatch;
    return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  }

  // Format ISO ou autres formats standards
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    throw new Error(`Date invalide: ${dateString}`);
  }

  return date;
}

/**
 * Parse un nombre (supporte virgule FR et point EN)
 */
export function parseNumber(value: string | number): number {
  if (typeof value === 'number') return value;
  if (!value) return 0;

  // Remplacer virgule par point pour parsing
  const normalized = value.toString().replace(',', '.');
  const parsed = parseFloat(normalized);

  return isNaN(parsed) ? 0 : parsed;
}
