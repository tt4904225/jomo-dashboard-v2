import { OrderRow } from '@/types/order';

interface SheetsResponse {
  data: OrderRow[];
  count: number;
  lastUpdated: string;
}

interface ApiResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export async function fetchSheetData(): Promise<ApiResult<SheetsResponse>> {
  try {
    const response = await fetch('/api/sheets');

    if (!response.ok) {
      const errorData = await response.json();
      return {
        success: false,
        error: errorData.error?.message || 'Erreur lors du chargement des données',
      };
    }

    const data = await response.json();
    return { success: true, data };
  } catch {
    return {
      success: false,
      error: 'Impossible de contacter le serveur',
    };
  }
}
