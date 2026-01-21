import { describe, it, expect } from 'vitest';
import { formatCurrency, formatPercent, formatOrderCount } from '../src/lib/formatters';

describe('formatCurrency', () => {
  it('formate un montant entier en euros', () => {
    const result = formatCurrency(4250);
    expect(result).toMatch(/4[\s\u202f]?250[\s\u202f]?€/);
  });

  it('formate un montant décimal sans centimes', () => {
    const result = formatCurrency(4250.75);
    expect(result).toMatch(/4[\s\u202f]?251[\s\u202f]?€/);
  });

  it('retourne N/A pour null', () => {
    expect(formatCurrency(null)).toBe('N/A');
  });

  it('retourne N/A pour undefined', () => {
    expect(formatCurrency(undefined)).toBe('N/A');
  });

  it('formate zéro correctement', () => {
    const result = formatCurrency(0);
    expect(result).toMatch(/0[\s\u202f]?€/);
  });
});

describe('formatPercent', () => {
  it('formate un pourcentage positif avec signe +', () => {
    expect(formatPercent(12.5)).toBe('+12,5 %');
  });

  it('formate un pourcentage négatif avec signe -', () => {
    expect(formatPercent(-8.3)).toBe('-8,3 %');
  });

  it('formate zéro avec signe +', () => {
    expect(formatPercent(0)).toBe('+0,0 %');
  });

  it('retourne N/A pour null', () => {
    expect(formatPercent(null)).toBe('N/A');
  });

  it('retourne N/A pour undefined', () => {
    expect(formatPercent(undefined)).toBe('N/A');
  });
});

describe('formatOrderCount', () => {
  it('formate le pluriel pour plusieurs commandes', () => {
    expect(formatOrderCount(47)).toBe('47 commandes');
  });

  it('formate le singulier pour une commande', () => {
    expect(formatOrderCount(1)).toBe('1 commande');
  });

  it('formate zéro commandes au pluriel', () => {
    expect(formatOrderCount(0)).toBe('0 commandes');
  });

  it('retourne N/A pour null', () => {
    expect(formatOrderCount(null)).toBe('N/A');
  });

  it('retourne N/A pour undefined', () => {
    expect(formatOrderCount(undefined)).toBe('N/A');
  });
});
