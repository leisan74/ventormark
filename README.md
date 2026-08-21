# Express + Vercel File API

Vercel-ready Express API that reads JSON files from `public/` and returns their raw contents as `text/plain`.

## Endpoints

- `GET /`
- `GET /health`
- `GET /output` -> `public/output.json`
- `GET /token` -> `public/token.json`

## Deploy

Import this project into Vercel and deploy. No separate server is required.

Replace `public/output.json` and `public/token.json` with your real files before deployment.
