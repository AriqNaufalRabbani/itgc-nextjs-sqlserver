# ITGC Dashboard — Next.js + SQL Server (Starter)

This project is a starter template for an **Information Technology General Controls (ITGC)** dashboard built with Next.js (App Router) and Microsoft SQL Server as the database.

It includes:
- Recharts examples (Bar, Line, Pie)
- TanStack Table + react-window virtualized table for 10k+ rows
- API route connecting to SQL Server using `mssql`
- SQL script to create & seed a `controls` table with 15,000 rows
- Tailwind CSS for styling

## What's included
- `app/` — Next.js App Router pages & components
- `lib/db.ts` — centralized SQL Server connection (uses connection pool)
- `app/api/controls/route.ts` — server API to fetch paged controls
- `sql/init.sql` — SQL Server script to create and seed data

## Requirements
- Node.js (v18+ recommended)
- Docker (optional) — for running SQL Server locally
- SQL Server instance (local, Docker, or cloud)

## Run with Docker (SQL Server)
Example to start a SQL Server container:

```bash
docker run -e 'ACCEPT_EULA=Y' -e 'SA_PASSWORD=YourStrong!Passw0rd' -p 1433:1433 --name mssql -d mcr.microsoft.com/mssql/server:2022-latest
```

Then run the SQL script `sql/init.sql` against that server (use `sqlcmd` or any SQL client).

## Environment variables
Copy `.env.local.example` to `.env.local` and set the values:

```
DB_SERVER=localhost
DB_PORT=1433
DB_USER=sa
DB_PASSWORD=YourStrong!Passw0rd
DB_DATABASE=itgcdb
```

## Quick start
1. Install dependencies:
```bash
npm install
```
2. Start dev server:
```bash
npm run dev
```
3. Visit http://localhost:3000

API endpoints:
- `GET /api/controls?page=1&pageSize=100` — paged controls (server-side query)

## Notes
- This project uses server-side `mssql` connection pooling. Keep connection logic on the server (API routes).
- For production, secure environment variables and follow best practices.
