import { NextResponse } from 'next/server';
import { sendEmail, getAlertState } from '@/lib/email';
import MorningAlertEmail from '@/emails/MorningAlertEmail';

export async function POST() {
  // Sécurité : ne pas exposer en production sans protection
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      { error: 'Route désactivée en production' },
      { status: 403 }
    );
  }

  try {
    const testData = {
      revenue: 245.50,
      orderCount: 8,
      evolutionPercent: -25, // Test warning state
      date: new Date().toLocaleDateString('fr-FR'),
    };

    const alertState = getAlertState(testData.evolutionPercent);

    await sendEmail({
      to: process.env.ALERT_EMAIL_TO || 'test@example.com',
      subject: `[TEST] Récap JOMO - ${testData.date}`,
      react: MorningAlertEmail({
        ...testData,
        alertState,
      }),
    });

    return NextResponse.json({ success: true, message: 'Email de test envoyé' });
  } catch (error) {
    console.error('Test email error:', error);
    return NextResponse.json(
      { error: 'Échec de l\'envoi de l\'email de test' },
      { status: 500 }
    );
  }
}
