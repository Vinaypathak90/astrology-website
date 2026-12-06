# Astrology Portfolio & Online Consultation

Full-stack project starter for an astrology portfolio and online consultation platform.

## Project Structure

- `frontend/` — React (Vite), Tailwind CSS, React Router, and Supabase client
- `backend/` — Node.js, Express, and Supabase client

## Prerequisites

- Node.js (v18+ recommended)
- npm

## Environment Setup

1. **Backend**: Copy `backend/.env.example` to `backend/.env` and fill in your Supabase credentials:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. **Frontend**: Copy `frontend/.env.example` to `frontend/.env` and fill in your Supabase and API URLs:
   ```bash
   cp frontend/.env.example frontend/.env
   ```

## Running the Servers

### Backend (`http://localhost:5000`)

```bash
cd backend
npm install
npm run dev
```

Health check endpoint: `GET http://localhost:5000/api/health` -> `{ "status": "ok" }`

### Frontend (`http://localhost:5173`)

```bash
cd frontend
npm install
npm run dev
```
