# JOMO Dashboard

Dashboard personnel pour centraliser les KPIs de productivité et bien-être.

## Prérequis

- Node.js 20.x LTS
- npm (ou pnpm 8.x)

## Installation

1. Cloner le repository :
```bash
git clone <repository-url>
cd jomo-dashboard
```

2. Installer les dépendances :
```bash
npm install
```

3. Configurer les variables d'environnement :
```bash
cp .env.example .env.local
```

4. Éditer `.env.local` avec vos valeurs :
```bash
BASIC_AUTH_USER=votre_utilisateur
BASIC_AUTH_PASSWORD=votre_mot_de_passe
```

## Développement

Démarrer le serveur de développement :
```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

Le navigateur demandera les identifiants Basic Auth configurés dans `.env.local`.

## Scripts Disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Démarrer le build de production |
| `npm run lint` | Exécuter ESLint |

## Variables d'Environnement

Configurer dans `.env.local` (local) et Vercel Dashboard (production) :

| Variable | Description | Requis |
|----------|-------------|--------|
| `BASIC_AUTH_USER` | Utilisateur pour l'accès au dashboard | ✅ |
| `BASIC_AUTH_PASSWORD` | Mot de passe (utiliser un mot de passe fort) | ✅ |
| `GOOGLE_SHEETS_ID` | ID du spreadsheet (dans l'URL) | ✅ |
| `GOOGLE_SERVICE_ACCOUNT_KEY` | Credentials JSON encodés en base64 | ✅ |
| `GOOGLE_SHEETS_TAB_NAME` | Nom de l'onglet principal | ✅ |
| `GOOGLE_SHEETS_TAB_2026` | Nom de l'onglet données 2026 | ✅ |
| `RESEND_API_KEY` | Clé API Resend (re_xxxx) | ✅ |
| `ALERT_EMAIL_TO` | Email destinataire des alertes | ✅ |
| `CRON_SECRET` | Secret pour sécuriser les crons | ✅ |

## Alertes Email Automatiques

Le système envoie automatiquement des récaps par email :

- **Morning Alert** (Lu-Ve à 8h Paris) : CA et commandes de la veille vs J-7
- **Monday Recap** (Lundi à 8h Paris) : Récap du weekend vs weekend précédent

### Seuils d'Alerte

| État | Condition | Emoji |
|------|-----------|-------|
| 🎉 Celebration | ≥ +30% | Excellente performance |
| 📊 Normal | Entre -20% et +30% | Performance normale |
| 🟠 Warning | ≤ -20% | Attention requise |
| 🔴 Danger | ≤ -40% | Performance critique |

### Configuration Vercel Cron

Les crons sont configurés dans `vercel.json` :
- `0 7 * * 1-5` : Morning alert (Lu-Ve à 7h UTC = 8h Paris)
- `0 7 * * 1` : Monday recap (Lundi à 7h UTC = 8h Paris)

### Limites Resend (Free Tier)

- 100 emails/jour
- 3000 emails/mois
- Suffisant pour 1 destinataire, ~22 emails/mois

### Test Manuel des Crons

```bash
# Remplacer YOUR_CRON_SECRET et YOUR_URL
curl -H "Authorization: Bearer YOUR_CRON_SECRET" https://YOUR_URL/api/cron/morning-alert
curl -H "Authorization: Bearer YOUR_CRON_SECRET" https://YOUR_URL/api/cron/monday-recap
```

## Déploiement

Le projet se déploie automatiquement sur Vercel à chaque push sur `main`.

Configurer toutes les variables d'environnement listées ci-dessus dans Vercel Dashboard.

## Stack Technique

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Déploiement:** Vercel
