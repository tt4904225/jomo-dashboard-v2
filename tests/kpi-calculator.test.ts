import { describe, it, expect } from 'vitest';
import {
  computeMonthlyRevenue,
  computeOrderCount,
  computeEvolutionPercent,
  computeTopProduct,
} from '@/lib/kpi-calculator';
import { OrderRow } from '@/types/order';

// Helper pour créer une OrderRow avec les valeurs par défaut
function createMockOrderRow(partial: Partial<OrderRow>): OrderRow {
  return {
    order_id: '',
    order_num: '',
    date: '',
    email: '',
    status: '',
    currency: 'EUR',
    subtotal_ht: 0,
    taxes: 0,
    shipping: 0,
    montant_ht: 0,
    shipping_taxes: 0,
    total_ttc: 0,
    discount: 0,
    promo_code: '',
    payment_mode: '',
    invoice_num: '',
    receipt_num: '',
    has_invoice: false,
    shipping_method: '',
    article_quantity: 0,
    article_title: '',
    article_options_variants: '',
    article_price: 0,
    article_sku: '',
    last_name: '',
    first_name: '',
    phone: '',
    company: '',
    vat_number: '',
    shipping_address_last_name: '',
    shipping_address_first_name: '',
    shipping_address: '',
    billing_address: '',
    shipping_tracking_num: '',
    customer_note: '',
    internal_note: '',
    origin: '',
    tax_amount_0: 0,
    tax_amount_2_1: 0,
    tax_amount_5_5: 0,
    tax_amount_20: 0,
    taxable_amount_0: 0,
    taxable_amount_2_1: 0,
    taxable_amount_5_5: 0,
    taxable_amount_20: 0,
    invoice_url: '',
    order_summary_url: '',
    ...partial,
  };
}

// Mock data - Janvier 2026
const mockRows: OrderRow[] = [
  createMockOrderRow({
    order_id: 'ORD001',
    date: '15/01/2026',
    total_ttc: 50.00,
    article_quantity: 2,
    article_title: 'Oolong Hivernal',
  }),
  createMockOrderRow({
    order_id: 'ORD001', // Même commande, autre article (double-comptage à éviter)
    date: '15/01/2026',
    total_ttc: 50.00,
    article_quantity: 1,
    article_title: 'Thé Vert Bio',
  }),
  createMockOrderRow({
    order_id: 'ORD002',
    date: '16/01/2026',
    total_ttc: 40.00,
    article_quantity: 3,
    article_title: 'Oolong Hivernal',
  }),
];

describe('computeMonthlyRevenue', () => {
  it('devrait calculer le CA sans double-comptage', () => {
    const revenue = computeMonthlyRevenue(mockRows, 0, 2026); // Janvier 2026
    // ORD001 = 50€, ORD002 = 40€ → Total = 90€
    expect(revenue).toBe(90);
  });

  it('devrait retourner 0 pour un mois sans commandes', () => {
    const revenue = computeMonthlyRevenue(mockRows, 5, 2026); // Juin 2026
    expect(revenue).toBe(0);
  });

  it('devrait ignorer les lignes avec dates invalides', () => {
    const rowsWithInvalid = [
      ...mockRows,
      createMockOrderRow({
        order_id: 'ORD003',
        date: 'invalid',
        total_ttc: 100,
      }),
    ];
    const revenue = computeMonthlyRevenue(rowsWithInvalid, 0, 2026);
    expect(revenue).toBe(90);
  });
});

describe('computeOrderCount', () => {
  it('devrait compter les commandes uniques', () => {
    const count = computeOrderCount(mockRows, 0, 2026);
    expect(count).toBe(2); // ORD001 et ORD002
  });

  it('devrait retourner 0 pour un mois sans commandes', () => {
    const count = computeOrderCount(mockRows, 5, 2026);
    expect(count).toBe(0);
  });
});

describe('computeEvolutionPercent', () => {
  it('devrait calculer une évolution positive', () => {
    const evolution = computeEvolutionPercent(120, 100);
    expect(evolution).toBe(20);
  });

  it('devrait calculer une évolution négative', () => {
    const evolution = computeEvolutionPercent(80, 100);
    expect(evolution).toBe(-20);
  });

  it('devrait retourner null si valeur précédente est 0', () => {
    const evolution = computeEvolutionPercent(100, 0);
    expect(evolution).toBeNull();
  });

  it('devrait calculer une évolution de 0%', () => {
    const evolution = computeEvolutionPercent(100, 100);
    expect(evolution).toBe(0);
  });
});

describe('computeTopProduct', () => {
  it('devrait identifier le produit le plus vendu', () => {
    const top = computeTopProduct(mockRows, 0, 2026);
    // Oolong Hivernal : 2 + 3 = 5, Thé Vert Bio : 1
    expect(top).toEqual({ name: 'Oolong Hivernal', quantity: 5 });
  });

  it('devrait retourner null pour un mois sans commandes', () => {
    const top = computeTopProduct(mockRows, 5, 2026);
    expect(top).toBeNull();
  });

  it('devrait retourner null si pas de produits', () => {
    const rowsWithoutProducts = [
      createMockOrderRow({
        order_id: 'ORD001',
        date: '15/01/2026',
        total_ttc: 50,
        article_title: '', // Pas de titre produit
      }),
    ];
    const top = computeTopProduct(rowsWithoutProducts, 0, 2026);
    expect(top).toBeNull();
  });
});
