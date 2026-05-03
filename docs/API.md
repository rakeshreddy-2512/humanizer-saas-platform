# API Documentation

Base URL: `/api/v1`

## Auth
- `POST /auth/register`
- `POST /auth/login`

## Tools
- `POST /tools/humanize` body: `{ text, mode }`
- `POST /tools/detect` body: `{ text }`
- `POST /tools/plagiarism` body: `{ text }`

## Health
- `GET /`
