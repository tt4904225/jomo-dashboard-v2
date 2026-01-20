import { NextResponse } from 'next/server';
import { GoogleSheetsService } from '@/lib/sheets';
import { createErrorResponse } from '@/lib/errors';

export async function GET() {
  try {
    const sheetsService = new GoogleSheetsService();
    const { data, warnings } = await sheetsService.fetchOrderRows();

    return NextResponse.json({
      data,
      count: data.length,
      lastUpdated: new Date().toISOString(),
      ...(warnings.length > 0 && { warnings }),
    });
  } catch (error) {
    console.error('Sheets API error:', error);

    if (error instanceof Error) {
      if (error.message.includes('credentials') || error.message.includes('invalid_grant')) {
        return NextResponse.json(
          createErrorResponse('SHEETS_CONNECTION_ERROR', 'Impossible de se connecter à Google Sheets. Vérifiez les credentials.'),
          { status: 500 }
        );
      }
      if (error.message.includes('quota') || error.message.includes('rateLimitExceeded')) {
        return NextResponse.json(
          createErrorResponse('QUOTA_EXCEEDED', 'Quota API dépassé, réessayez plus tard.'),
          { status: 503 }
        );
      }
      if (error.message.includes('not found') || error.message.includes('Unable to parse range')) {
        return NextResponse.json(
          createErrorResponse('SHEETS_CONNECTION_ERROR', 'Google Sheets inaccessible. Vérifiez l\'ID du spreadsheet et les permissions.'),
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      createErrorResponse('UNKNOWN_ERROR', 'Erreur inattendue lors du chargement des données.'),
      { status: 500 }
    );
  }
}
