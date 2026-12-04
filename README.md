### ZIGZI Maroune

## Prérequis
- Node.js
- XAMPP

## Installation
1. Dans XAMPP, démarrez Apache et MySQL.
2. Dans `http://localhost/phpmyadmin`, créez la base `smartstage` et importez `stages.sql`.
3. Configurez l’API :

```terminal depuis la racine de projet:
cd smartstage-api
Copy-Item .env.example .env
```

Vérifiez dans `.env` l’adresse de la base XAMPP par défaut :

```env
DATABASE_URL="mysql://root:@localhost:3306/smartstage"
```

Installez les dépendances de l’API et du frontend :

```dans un terminal:
  npm install --global pnpm
```
```terminal depuis la racine de projet:
cd smartstage-api
Copy-Item .env.example .env
pnpm install
pnpm exec prisma generate
```

```terminal depuis la racine de projet:
cd smartstage
npm ci
```

## Lancer l’application

Dans `smartstage-api` :

```powershell
pnpm run start:dev
```

Dans `smartstage` :

```powershell
npm run dev
```

Ouvrez l’adresse indiquée par Vite, généralement `http://localhost:5173`.
