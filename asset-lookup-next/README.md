# Asset Lookup · Next.js app

[Project overview](../README.md) · [Search form](app/page.tsx) · [Lookup route](app/api/lookup/route.ts) · [Device model](prisma/schema.prisma)

This is the database-backed version of Asset Lookup. Use an empty development database and fictional device records for the walkthrough.

## Local setup

Use Node.js 22.12+ or 24, npm and PostgreSQL. From the repository root, install the app dependencies.

```sh
cd asset-lookup-next
npm ci
```

Create `.env` in this directory. Replace the sample connection string with the URL for your own development database.

```dotenv
DATABASE_URL="postgresql://user:password@localhost:5432/asset_lookup_demo"
```

Generate Prisma Client and apply the [migration](prisma/migrations/20260617010147_init/migration.sql).

```sh
npx prisma generate
npx prisma migrate deploy
```

In a SQL client connected to the same development database, insert one fictional record.

```sql
INSERT INTO "Device" ("assetTag", "name", "purchaseDate", "model")
VALUES ('DEMO-1001', 'Demo User', '2024', 'Chromebook 3110')
ON CONFLICT ("assetTag") DO NOTHING;
```

Run `npm run dev`, open [localhost:3000](http://localhost:3000) and search for `DEMO-1001`. The result should show **Demo User**, **Chromebook 3110** and **2024**.

## Check the API

With the demo record in place, open the following routes on your local server.

| Request | Expected response |
| --- | --- |
| [Known tag](http://localhost:3000/api/lookup?tag=DEMO-1001) | `200` with the matching device |
| [Unknown tag](http://localhost:3000/api/lookup?tag=UNKNOWN) | `404` with the message `Not found` |
| [Missing tag parameter](http://localhost:3000/api/lookup) | `400` with the message `Missing tag` |

The [route](app/api/lookup/route.ts) logs the database call duration in milliseconds to the server terminal. Use the browser network panel separately to measure the complete request.

## Development checks

After generating Prisma Client, run `npm run lint` and `npx tsc --noEmit` from this directory.
