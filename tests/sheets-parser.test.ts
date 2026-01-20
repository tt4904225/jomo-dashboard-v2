import { describe, it, expect } from 'vitest';
import { parseOrderDate, parseNumber } from '@/lib/sheets-parser';

describe('parseOrderDate', () => {
  it('devrait parser le format FR (JJ/MM/AAAA)', () => {
    const date = parseOrderDate('15/01/2026');
    expect(date.getDate()).toBe(15);
    expect(date.getMonth()).toBe(0); // Janvier = 0
    expect(date.getFullYear()).toBe(2026);
  });

  it('devrait parser le format ISO', () => {
    const date = parseOrderDate('2026-01-15');
    expect(date.getDate()).toBe(15);
    expect(date.getMonth()).toBe(0);
    expect(date.getFullYear()).toBe(2026);
  });

  it('devrait lever une erreur pour une chaîne vide', () => {
    expect(() => parseOrderDate('')).toThrow('Date invalide: chaîne vide');
  });

  it('devrait lever une erreur pour un format invalide', () => {
    expect(() => parseOrderDate('invalid-date')).toThrow('Date invalide');
  });
});

describe('parseNumber', () => {
  it('devrait parser un nombre avec virgule (FR)', () => {
    expect(parseNumber('123,45')).toBe(123.45);
  });

  it('devrait parser un nombre avec point (EN)', () => {
    expect(parseNumber('123.45')).toBe(123.45);
  });

  it('devrait retourner le nombre directement si déjà number', () => {
    expect(parseNumber(42)).toBe(42);
  });

  it('devrait retourner 0 pour une valeur vide', () => {
    expect(parseNumber('')).toBe(0);
  });

  it('devrait retourner 0 pour une valeur non numérique', () => {
    expect(parseNumber('abc')).toBe(0);
  });
});
