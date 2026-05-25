# TeamFlow – Task Management System

Full-stack Jira-style QA task management with **React + Express + Prisma + SQLite**.

## Tech stack

| Layer | Technology |
|-------|------------|
| Frontend | React (Vite), TypeScript, Tailwind CSS, React Router, @dnd-kit |
| Backend | Node.js, Express.js, JWT |
| Database | SQLite via Prisma ORM (`backend/dev.db`) |

## Project structure

```
/frontend   React app
/backend    Express API + Prisma
```

## Quick start

```bash
npm run install:all
npm run dev
```

- **Frontend:** http://localhost:5173  
- **API:** http://localhost:5000  

Sign up at `/signup` — no demo accounts.

## API endpoints

| Method | Endpoint | Auth |
|--------|----------|------|
| POST | `/auth/signup` | No |
| POST | `/auth/login` | No |
| GET | `/tasks` | JWT |
| POST | `/tasks` | JWT |
| PUT | `/tasks/:id` | JWT |
| PATCH | `/tasks/:id/status` | JWT |
| DELETE | `/tasks/:id` | JWT |

## Kanban workflow

1. **QA IN PROGRESS** — default when a task is created  
2. **QA DONE**  
3. **MAIL SENT TO DEV**  

Drag rules: `QA IN PROGRESS` → `QA DONE` → `MAIL SENT TO DEV`

## Task fields

- Task Name, Dev TL Name, QA TL Name, Task ETA, Client Name, Assigned QA Name, Created Date, Status

## Database

SQLite file is auto-created at `backend/dev.db` when you run:

```bash
cd backend
npx prisma db push
```

Or from root after `npm run install:all` (runs `postinstall`).

View data with Prisma Studio:

```bash
npm run db:studio
```

## Environment

Copy `backend/.env.example` to `backend/.env` if needed. Defaults work for local dev.

If you serve the built frontend separately from the API, create `frontend/.env` and set:

```bash
VITE_API_URL=http://localhost:5000
```

## Deploy frontend (Netlify)

```bash
cd frontend
npm run build
```

Set `VITE_API_URL` to your deployed API URL in production.
