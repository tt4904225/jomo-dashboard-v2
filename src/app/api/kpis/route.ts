import { NextResponse } from 'next/server';
import { GoogleSheetsService } from '@/lib/sheets';
import { computeAllKPIs } from '@/lib/kpi-calculator';
import { createErrorResponse } from '@/lib/errors';

export async function GET() {
  try {
    const sheetsService = new GoogleSheetsService();
    const { data: rows } = await sheetsService.fetchOrderRows();
    const kpis = computeAllKPIs(rows);

    return NextResponse.json(kpis);
  } catch (error) {
    console.error('KPIs API error:', error);

    if (error instanceof Error) {
      if (error.message.includes('credentials') || error.message.includes('auth')) {
        return NextResponse.json(
          createErrorResponse('SHEETS_CONNECTION_ERROR', 'Impossible de charger les données'),
          { status: 500 }
        );
      }
      if (error.message.includes('quota') || error.message.includes('rateLimitExceeded')) {
        return NextResponse.json(
          createErrorResponse('QUOTA_EXCEEDED', 'Quota API dépassé, réessayez plus tard.'),
          { status: 503 }
        );
      }
    }

    return NextResponse.json(
      createErrorResponse('UNKNOWN_ERROR', 'Erreur lors du calcul des KPIs'),
      { status: 500 }
    );
  }
}
