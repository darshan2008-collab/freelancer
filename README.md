# freelancer

DevSphere Studio — Full-Stack Web Platform for Hardware Solutions, Software Development & 4K Video Editing.

## Project Structure

- `frontend/` — React 19 + Vite + Tailwind CSS UI (`src/`, `public/`, `vite.config.ts`, `index.html`)
- `backend/` — Node.js REST API Server (`server.mjs`, `routes/`, `controllers/`)
- `database/` — Relational SQL Schema (`schema.sql`), Seeder (`seed.mjs`), and Persistent Store (`store.json`)

## Getting Started

```bash
npm install
npm run db:seed
npm run dev
```

- **Frontend UI**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

## Production Build

```bash
npm run build
npm run preview
```
