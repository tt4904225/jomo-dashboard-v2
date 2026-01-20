import { google } from 'googleapis';
import { OrderRow } from '@/types/order';

// Structure de l'onglet "DATA ALL 2026" (16 colonnes)
// 0: Identifiant de la commande, 1: Prénom, 2: Nom, 3: Email, 4: Phone,
// 5: Montant total TTC, 6: Numéro de commande, 7: Date de la commande,
// 8: Nouveau client ?, 9: Montant total HT sans Livraison,
// 10: Montant total TTC sans livraison, 11: Frais de livraison HT,
// 12: Frais de livraison TTC, 13: Bon de réduction,
// 14: Montant total HT sans livraison & avant réduction, 15: Montant HT

export class GoogleSheetsService {
  private sheets;
  private spreadsheetId: string;
  private tabName: string;
  private tabName2026: string;

  constructor() {
    const credentials = JSON.parse(
      Buffer.from(process.env.GOOGLE_SERVICE_ACCOUNT_KEY!, 'base64').toString('utf-8')
    );

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    this.sheets = google.sheets({ version: 'v4', auth });
    this.spreadsheetId = process.env.GOOGLE_SHEETS_ID!;
    this.tabName = process.env.GOOGLE_SHEETS_TAB_NAME || 'Data All';
    this.tabName2026 = process.env.GOOGLE_SHEETS_TAB_2026 || 'DATA ALL 2026';
  }

  async fetchOrderRows(): Promise<{ data: OrderRow[]; warnings: string[] }> {
    const warnings: string[] = [];

    // Fetch data from main tab (excluding 2026)
    const mainData = await this.fetchFromMainTab();
    const mainDataFiltered = mainData.filter((row) => !this.isYear2026(row.date));

    // Fetch data from 2026 tab with its specific structure
    let data2026: OrderRow[] = [];
    try {
      data2026 = await this.fetchFrom2026Tab();
    } catch (error) {
      warnings.push(`Impossible de lire l'onglet "${this.tabName2026}": ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
    }

    // Combine both datasets
    return {
      data: [...mainDataFiltered, ...data2026],
      warnings,
    };
  }

  private async fetchFromMainTab(): Promise<OrderRow[]> {
    const response = await this.sheets.spreadsheets.values.get({
      spreadsheetId: this.spreadsheetId,
      range: `'${this.tabName}'!A:AU`,
    });

    const rows = response.data.values;
    if (!rows || rows.length < 2) {
      return [];
    }

    return rows.slice(1).map((row) => this.parseMainRow(row));
  }

  private async fetchFrom2026Tab(): Promise<OrderRow[]> {
    const response = await this.sheets.spreadsheets.values.get({
      spreadsheetId: this.spreadsheetId,
      range: `'${this.tabName2026}'!A:P`,
    });

    const rows = response.data.values;
    if (!rows || rows.length < 2) {
      return [];
    }

    return rows.slice(1).map((row) => this.parse2026Row(row));
  }

  private isYear2026(dateString: string): boolean {
    if (!dateString) return false;
    if (dateString.includes('/')) {
      const parts = dateString.split('/');
      if (parts.length === 3) {
        return parts[2] === '2026' || parts[2].startsWith('2026');
      }
    }
    return dateString.startsWith('2026') || dateString.includes('2026');
  }

  // Parser pour "Data All" (47 colonnes)
  private parseMainRow(row: string[]): OrderRow {
    return {
      order_id: row[0] || '',
      order_num: row[1] || '',
      date: row[2] || '',
      email: row[3] || '',
      status: row[4] || '',
      currency: row[5] || '',
      subtotal_ht: this.parseNumber(row[6]),
      taxes: this.parseNumber(row[7]),
      shipping: this.parseNumber(row[8]),
      montant_ht: this.parseNumber(row[9]),
      shipping_taxes: this.parseNumber(row[10]),
      total_ttc: this.parseNumber(row[11]),
      discount: this.parseNumber(row[12]),
      promo_code: row[13] || '',
      payment_mode: row[14] || '',
      invoice_num: row[15] || '',
      receipt_num: row[16] || '',
      has_invoice: this.parseBoolean(row[17]),
      shipping_method: row[18] || '',
      article_quantity: this.parseInt(row[19]),
      article_title: row[20] || '',
      article_options_variants: row[21] || '',
      article_price: this.parseNumber(row[22]),
      article_sku: row[23] || '',
      last_name: row[24] || '',
      first_name: row[25] || '',
      phone: row[26] || '',
      company: row[27] || '',
      vat_number: row[28] || '',
      shipping_address_last_name: row[29] || '',
      shipping_address_first_name: row[30] || '',
      shipping_address: row[31] || '',
      billing_address: row[32] || '',
      shipping_tracking_num: row[33] || '',
      customer_note: row[34] || '',
      internal_note: row[35] || '',
      origin: row[36] || '',
      tax_amount_0: this.parseNumber(row[37]),
      tax_amount_2_1: this.parseNumber(row[38]),
      tax_amount_5_5: this.parseNumber(row[39]),
      tax_amount_20: this.parseNumber(row[40]),
      taxable_amount_0: this.parseNumber(row[41]),
      taxable_amount_2_1: this.parseNumber(row[42]),
      taxable_amount_5_5: this.parseNumber(row[43]),
      taxable_amount_20: this.parseNumber(row[44]),
      invoice_url: row[45] || '',
      order_summary_url: row[46] || '',
    };
  }

  // Parser pour "DATA ALL 2026" (16 colonnes avec structure différente)
  private parse2026Row(row: string[]): OrderRow {
    return {
      order_id: row[0] || '',                    // Identifiant de la commande
      order_num: row[6] || '',                   // Numéro de commande
      date: row[7] || '',                        // Date de la commande
      email: row[3] || '',                       // Email
      status: '',                                // Non disponible
      currency: 'EUR',                           // Défaut
      subtotal_ht: this.parseNumber(row[9]),     // Montant total HT sans Livraison
      taxes: 0,                                  // Non disponible
      shipping: this.parseNumber(row[11]),       // Frais de livraison HT
      montant_ht: this.parseNumber(row[15]),     // Montant HT
      shipping_taxes: 0,                         // Non disponible
      total_ttc: this.parseNumber(row[5]),       // Montant total TTC
      discount: this.parseNumber(row[13]),       // Bon de réduction
      promo_code: '',                            // Non disponible
      payment_mode: '',                          // Non disponible
      invoice_num: '',                           // Non disponible
      receipt_num: '',                           // Non disponible
      has_invoice: false,                        // Non disponible
      shipping_method: '',                       // Non disponible
      article_quantity: 0,                       // Non disponible
      article_title: '',                         // Non disponible
      article_options_variants: '',              // Non disponible
      article_price: 0,                          // Non disponible
      article_sku: '',                           // Non disponible
      last_name: row[2] || '',                   // Nom
      first_name: row[1] || '',                  // Prénom
      phone: row[4] || '',                       // Phone
      company: '',                               // Non disponible
      vat_number: '',                            // Non disponible
      shipping_address_last_name: '',            // Non disponible
      shipping_address_first_name: '',           // Non disponible
      shipping_address: '',                      // Non disponible
      billing_address: '',                       // Non disponible
      shipping_tracking_num: '',                 // Non disponible
      customer_note: '',                         // Non disponible
      internal_note: '',                         // Non disponible
      origin: '',                                // Non disponible
      tax_amount_0: 0,                           // Non disponible
      tax_amount_2_1: 0,                         // Non disponible
      tax_amount_5_5: 0,                         // Non disponible
      tax_amount_20: 0,                          // Non disponible
      taxable_amount_0: 0,                       // Non disponible
      taxable_amount_2_1: 0,                     // Non disponible
      taxable_amount_5_5: 0,                     // Non disponible
      taxable_amount_20: 0,                      // Non disponible
      invoice_url: '',                           // Non disponible
      order_summary_url: '',                     // Non disponible
    };
  }

  private parseNumber(value: string | undefined): number {
    if (!value) return 0;
    const normalized = value.replace(',', '.').replace(/[^\d.-]/g, '');
    return parseFloat(normalized) || 0;
  }

  private parseInt(value: string | undefined): number {
    if (!value) return 0;
    return parseInt(value.replace(/[^\d-]/g, ''), 10) || 0;
  }

  private parseBoolean(value: string | undefined): boolean {
    if (!value) return false;
    const lower = value.toLowerCase().trim();
    return lower === 'true' || lower === 'oui' || lower === 'yes' || lower === '1';
  }
}
