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

## Déploiement

Le projet se déploie automatiquement sur Vercel à chaque push sur `main`.

Les variables d'environnement doivent être configurées dans Vercel Dashboard :
- `BASIC_AUTH_USER`
- `BASIC_AUTH_PASSWORD`

## Stack Technique

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Déploiement:** Vercel
