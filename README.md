### ZIGZI Maroune

## Prérequis
- Node.js
- XAMPP

## Installation
1. Dans XAMPP, démarrez Apache et MySQL.
2. Dans `http://localhost/phpmyadmin`, créez la base `smartstage` et importez `stages.sql`.
3. Configurez l’API :

```terminal depuis la racine de projet:
cd backend
Copy-Item .env.example .env
```

Vérifiez dans `.env` l’adresse de la base XAMPP par défaut :

```env
DATABASE_URL="mysql://root:@localhost:3306/smartstage"
```

Installez les dépendances de l’API et du frontend :

```dans un terminal:
    npm install -g pnpm@10
```
```terminal depuis la racine de projet:
cd backend
Copy-Item .env.example .env
pnpm install --frozen-lockfile
pnpm exec prisma generate
```

```terminal depuis la racine de projet:
cd frontend
npm ci
```

## Lancer l’application

Dans `backend` :

```powershell
pnpm run start:dev
```

Dans `frontend` :


```powershell
npm run dev
```

Ouvrez l’adresse indiquée par Vite, généralement `http://localhost:5173`.
```mermaid
flowchart LR
    U[Utilisateur] --> F[Frontend React 19 + Vite + Tailwind CSS]
    F -->|HTTP / JSON| API[NestJS API REST<br/>localhost:3000]

    subgraph Backend
        API --> C[StageController]
        C --> S[StageService]
        S --> P[PrismaService]
    end

    P -->|Prisma ORM| DB[(MySQL<br/>XAMPP :3306)]
    DB --> T[Table stages]
```
### rendu lors du premier lancement
<img src="affichage initial.png">

### formulaire d’ajout
<img src="form d'ajout.png">

### formulaire de modification
<img src="form modification.png">

### Recherche 

<img src="recherche.png">

