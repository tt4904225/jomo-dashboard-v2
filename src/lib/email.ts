import { Resend } from 'resend';

export type AlertState = 'celebration' | 'normal' | 'warning' | 'danger';

let resendClient: Resend | null = null;

function getResendClient(): Resend {
  if (!resendClient) {
    if (!process.env.RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY environment variable is not set');
    }
    resendClient = new Resend(process.env.RESEND_API_KEY);
  }
  return resendClient;
}

export function getAlertState(evolutionPercent: number | null): AlertState {
  if (evolutionPercent === null) return 'normal';
  if (evolutionPercent >= 30) return 'celebration';
  if (evolutionPercent <= -40) return 'danger';
  if (evolutionPercent <= -20) return 'warning';
  return 'normal';
}

interface SendEmailOptions {
  to: string;
  subject: string;
  react: React.ReactElement;
}

export async function sendEmail({ to, subject, react }: SendEmailOptions) {
  const resend = getResendClient();
  const { data, error } = await resend.emails.send({
    from: 'JOMO Dashboard <noreply@resend.dev>',
    to,
    subject,
    react,
  });

  if (error) {
    console.error('Email send error:', error);
    throw new Error(`Failed to send email: ${error.message}`);
  }

  return data;
}
