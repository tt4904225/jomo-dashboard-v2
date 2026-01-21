import { NextRequest, NextResponse } from 'next/server';
import { GoogleSheetsService } from '@/lib/sheets';
import { sendEmail, getAlertState } from '@/lib/email';
import {
  getLastWeekend,
  computeDayRevenue,
  computeDayOrders,
  computeEvolution,
} from '@/lib/date-kpis';
import MondayRecapEmail from '@/emails/MondayRecapEmail';

export async function GET(request: NextRequest) {
  // Vérification du secret cron
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    console.error('Cron monday-recap: Unauthorized');
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    console.log('Cron monday-recap: Starting...');

    // Récupérer les données
    const sheetsService = new GoogleSheetsService();
    const { data: rows } = await sheetsService.fetchOrderRows();

    // Weekend dernier
    const { saturday, sunday } = getLastWeekend();

    // Weekend il y a 2 semaines
    const previousSaturday = new Date(saturday);
    previousSaturday.setDate(previousSaturday.getDate() - 7);
    const previousSunday = new Date(sunday);
    previousSunday.setDate(previousSunday.getDate() - 7);

    // Calculer les KPIs
    const saturdayRevenue = computeDayRevenue(rows, saturday);
    const sundayRevenue = computeDayRevenue(rows, sunday);
    const totalRevenue = saturdayRevenue + sundayRevenue;
    const totalOrders = computeDayOrders(rows, saturday) + computeDayOrders(rows, sunday);

    const previousTotal = computeDayRevenue(rows, previousSaturday) + computeDayRevenue(rows, previousSunday);
    const evolutionPercent = computeEvolution(totalRevenue, previousTotal);

    const alertState = getAlertState(evolutionPercent);

    // Envoyer l'email
    const to = process.env.ALERT_EMAIL_TO;
    if (!to) {
      throw new Error('ALERT_EMAIL_TO non configuré');
    }

    await sendEmail({
      to,
      subject: `${alertState === 'celebration' ? '🎉 ' : alertState === 'danger' ? '🔴 ' : alertState === 'warning' ? '🟠 ' : ''}Récap Weekend JOMO`,
      react: MondayRecapEmail({
        saturdayRevenue,
        sundayRevenue,
        totalRevenue,
        totalOrders,
        evolutionPercent,
        alertState,
      }),
    });

    console.log(`Cron monday-recap: Success - Total: ${totalRevenue}€, Commandes: ${totalOrders}`);

    return NextResponse.json({
      success: true,
      data: { saturdayRevenue, sundayRevenue, totalRevenue, totalOrders, evolutionPercent, alertState },
    });
  } catch (error) {
    console.error('Cron monday-recap: Error', error);
    return NextResponse.json(
      { error: 'Échec de l\'envoi du récap weekend' },
      { status: 500 }
    );
  }
}
