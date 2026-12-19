# Metricly

Metricly is a SaaS analytics demo built with the Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui and Recharts.

## Run locally

Use Node.js 24 and pnpm 12.29.0, the versions used for development and tests.

```sh
pnpm install --frozen-lockfile
pnpm run dev
```

Open [Overview](http://localhost:3000/dashboard) or [Customers](http://localhost:3000/dashboard/customers). The root URL redirects to Overview. Saving a component refreshes the development preview.

Both pages use local fixtures. They run without a Supabase account or environment variables. The Supabase client helpers are available for future integration.

## What works today

Overview displays summary metrics, monthly charts, acquisition channels, activity and recent customers. Customers displays a six-row sample of a larger directory. Both views use the same customer records.

The date picker and menus open, but they do not change the dataset. Search, pagination, editing, exports, the remaining sidebar destinations and two customer summary cards are unfinished. The comparison percentages and sparklines still use shared sample values.

## Where to make changes

- `src/app/dashboard` owns the dashboard layout and passes data to each page's components.
- `src/data` holds sample records and totals. Amounts are in US dollars, ratios are fractions, calendar dates use YYYY-MM-DD, and elapsed times are in minutes.
- `src/types` describes customers and analytics. Icon and color mappings live with their components.
- `src/components/customers/customers-table.tsx` defines both the recent and directory table columns.
- `src/lib/format.ts` formats values for cards, tables and charts.

## Checks

```sh
pnpm test
pnpm run lint
pnpm run typecheck
pnpm run build
```

The tests use Node's built-in test runner. The production build fetches Inter through `next/font/google`. Run `pnpm start` after a successful build to preview production locally.
