# Asset Lookup

Look up a school device by its asset tag. The app returns the name on the record, device model and purchase year so IT staff can check a device during intake or repair.

**Next.js · TypeScript · Prisma · PostgreSQL**

[Run the current app](asset-lookup-next/README.md) · [Search interface](asset-lookup-next/app/page.tsx) · [API route](asset-lookup-next/app/api/lookup/route.ts) · [Database schema](asset-lookup-next/prisma/schema.prisma)

## From a tag to a device record

I built this project after working with a slow Google Apps Script lookup in a school IT workflow. My first prototypes scanned a list of devices. The current app uses the asset tag as the PostgreSQL primary key, so the server can request a single record with Prisma’s `findUnique`.

```mermaid
sequenceDiagram
    participant Staff as IT staff
    participant UI as Search form
    participant API as Next.js route
    participant DB as PostgreSQL
    Staff->>UI: Enter DEMO-1001
    UI->>API: GET /api/lookup?tag=DEMO-1001
    API->>DB: Find device by primary key
    DB-->>API: Device or no match
    alt Device found
        API-->>UI: 200 with device record
        UI-->>Staff: Show device details
    else Unknown tag
        API-->>UI: 404
        UI-->>Staff: Show no match
    end
```

The route logs elapsed time around the database call. This measures the query from the server and excludes the browser’s network and rendering time.

## Project history

| Version | What changed |
| --- | --- |
| **[Next.js app](asset-lookup-next/)** | The server queries PostgreSQL and returns one matching device. Start here for the full project. |
| [React prototype](asset-lookup-react/) | React state drives the form and result display using local examples. |
| [Browser prototype](prototypes/browser/index.html) | A single HTML page demonstrates the lookup with sample records. |
| [Command-line prototype](prototypes/cli/calc.ts) | A TypeScript script matches an argument against sample tags. |

For broader inventory questions, [AI Inventory Search](https://github.com/Jim-Motsch/ai-inventory-search) supports filtering by model, school and year.
