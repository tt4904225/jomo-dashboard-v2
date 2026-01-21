import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components';
import { AlertState } from '@/lib/email';

interface MorningAlertEmailProps {
  revenue: number;
  orderCount: number;
  evolutionPercent: number | null;
  alertState: AlertState;
  date: string;
}

const alertColors = {
  celebration: { bg: '#ECFDF5', text: '#059669', emoji: '🎉' },
  normal: { bg: '#F9FAFB', text: '#374151', emoji: '📊' },
  warning: { bg: '#FFF7ED', text: '#EA580C', emoji: '🟠' },
  danger: { bg: '#FEF2F2', text: '#DC2626', emoji: '🔴' },
};

export function MorningAlertEmail({
  revenue,
  orderCount,
  evolutionPercent,
  alertState,
  date,
}: MorningAlertEmailProps) {
  const colors = alertColors[alertState];
  const formattedRevenue = new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(revenue);

  const formattedEvolution = evolutionPercent !== null
    ? `${evolutionPercent >= 0 ? '+' : ''}${evolutionPercent.toFixed(1)}%`
    : 'N/A';

  return (
    <Html>
      <Head />
      <Preview>
        {colors.emoji} JOMO - CA {date}: {formattedRevenue}
      </Preview>
      <Body style={{ backgroundColor: '#f9fafb', fontFamily: 'Arial, sans-serif' }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
          <Heading style={{ color: '#1f2937', fontSize: '24px', marginBottom: '20px' }}>
            {colors.emoji} Récap JOMO - {date}
          </Heading>

          <Section style={{
            backgroundColor: colors.bg,
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '16px',
          }}>
            <Text style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 8px 0' }}>
              Chiffre d&apos;affaires
            </Text>
            <Text style={{ fontSize: '32px', fontWeight: 'bold', color: colors.text, margin: '0' }}>
              {formattedRevenue}
            </Text>
          </Section>

          <Section style={{
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            padding: '24px',
            border: '1px solid #e5e7eb',
          }}>
            <table style={{ width: '100%' }}>
              <tbody>
                <tr>
                  <td style={{ padding: '8px 0' }}>
                    <Text style={{ color: '#6b7280', margin: 0 }}>Commandes</Text>
                    <Text style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', margin: '4px 0 0 0' }}>
                      {orderCount}
                    </Text>
                  </td>
                  <td style={{ padding: '8px 0', textAlign: 'right' as const }}>
                    <Text style={{ color: '#6b7280', margin: 0 }}>vs J-7</Text>
                    <Text style={{
                      fontSize: '20px',
                      fontWeight: 'bold',
                      color: colors.text,
                      margin: '4px 0 0 0',
                    }}>
                      {formattedEvolution}
                    </Text>
                  </td>
                </tr>
              </tbody>
            </table>
          </Section>

          <Text style={{ color: '#9ca3af', fontSize: '12px', textAlign: 'center' as const, marginTop: '24px' }}>
            Envoyé automatiquement par JOMO Dashboard
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

export default MorningAlertEmail;
