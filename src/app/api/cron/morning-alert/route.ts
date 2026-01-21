import { NextRequest, NextResponse } from 'next/server';
import { GoogleSheetsService } from '@/lib/sheets';
import { sendEmail, getAlertState } from '@/lib/email';
import {
  getYesterday,
  getLastWeekSameDay,
  computeDayRevenue,
  computeDayOrders,
  computeEvolution,
} from '@/lib/date-kpis';
import MorningAlertEmail from '@/emails/MorningAlertEmail';

export async function GET(request: NextRequest) {
  // Vérification du secret cron
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    console.error('Cron morning-alert: Unauthorized');
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    console.log('Cron morning-alert: Starting...');

    // Récupérer les données
    const sheetsService = new GoogleSheetsService();
    const { data: rows } = await sheetsService.fetchOrderRows();

    // Calculer les KPIs
    const yesterday = getYesterday();
    const lastWeekSameDay = getLastWeekSameDay(yesterday);

    const revenue = computeDayRevenue(rows, yesterday);
    const orderCount = computeDayOrders(rows, yesterday);
    const previousRevenue = computeDayRevenue(rows, lastWeekSameDay);
    const evolutionPercent = computeEvolution(revenue, previousRevenue);

    const alertState = getAlertState(evolutionPercent);

    // Formater la date
    const dateStr = yesterday.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });

    // Envoyer l'email
    const to = process.env.ALERT_EMAIL_TO;
    if (!to) {
      throw new Error('ALERT_EMAIL_TO non configuré');
    }

    await sendEmail({
      to,
      subject: `${alertState === 'celebration' ? '🎉 ' : alertState === 'danger' ? '🔴 ' : alertState === 'warning' ? '🟠 ' : ''}Récap JOMO - ${dateStr}`,
      react: MorningAlertEmail({
        revenue,
        orderCount,
        evolutionPercent,
        alertState,
        date: dateStr,
      }),
    });

    console.log(`Cron morning-alert: Success - CA: ${revenue}€, Commandes: ${orderCount}, Évolution: ${evolutionPercent?.toFixed(1)}%`);

    return NextResponse.json({
      success: true,
      data: { revenue, orderCount, evolutionPercent, alertState },
    });
  } catch (error) {
    console.error('Cron morning-alert: Error', error);
    return NextResponse.json(
      { error: 'Échec de l\'envoi de l\'alerte' },
      { status: 500 }
    );
  }
}
