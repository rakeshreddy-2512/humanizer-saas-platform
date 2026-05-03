# Humanizer SaaS Platform

Production-style full-stack platform for AI text humanization, AI content detection, plagiarism checking, rewriting, and grammar/readability workflows.

## Tech Stack
- **Frontend:** React, Tailwind CSS, React Router, Axios, Framer Motion
- **Backend:** FastAPI, SQLAlchemy, PostgreSQL, JWT auth
- **AI/NLP:** OpenAI API integration hooks, transformers-ready NLP service layer

## Features
- Auth: register, login, logout, JWT, hashed passwords, protected routes, forgot/reset pages, user profile
- AI Humanizer modes: Academic, Casual, Professional, SEO, Creative
- AI detector: AI/Human score, sentence-level analysis
- Plagiarism checker: similarity score, duplicate detection, source comparison
- Dashboard: usage widgets, history, reports, saved documents scaffolding
- UI: responsive premium SaaS layout, dark mode, glassmorphism cards, animated hero
- Extras: export/report placeholders, error handling structure, API docs endpoint

## Project Structure

```
frontend/
backend/
api/
models/
database/
docs/
```

## Setup

### 1) Environment
Copy env file:
```bash
cp .env.example .env
```

### 2) Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 3) Frontend
```bash
cd frontend
npm install
npm run dev
```

## API Documentation
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`
- Supplemental docs: `docs/API.md`

## Demo Data
Use seeded login defaults in frontend forms:
- Email: `demo@humanizer.ai`
- Password: `Demo123!`

## Production Hardening Checklist
- Add Redis-backed rate limiting
- Integrate background workers (Celery/RQ) for heavy NLP jobs
- Replace demo plagiarism corpus with indexed source crawler/vector DB
- Add object storage for PDF report artifacts
- Add monitoring, auditing, and SIEM hooks
