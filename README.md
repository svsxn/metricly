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

Overview and Customers use a fixed demo snapshot at the close of November 30, 2026. Narrow displays keep the customer name, plan, status and monthly recurring revenue visible. Select a row or press Enter on its details button for the full record.

The directory supports search by name or email, combined plan and status filters, oldest or newest ordering, and pagination. Reset returns to the first unfiltered page. These controls affect the directory only.

The dashboard shows the latest reporting month and a trailing year of trends. The date picker and chart period menus currently change their own selection only. Exports, editing and the remaining sidebar destinations are unfinished.

## How the sample data works

- The directory contains 2,486 fictional accounts. The generator uses a repeatable sequence and reserved example.com email addresses. Reloading the page gives the same records.
- Monthly revenue is the sum of active subscriptions at month end. Trial and canceled accounts contribute zero. Customers include all three statuses. An account is at risk after at least 14 days of inactivity on an active plan.
- Active users are people across those accounts, grouped by the account's acquisition channel. Visits, historical user totals and historical inactivity counts are simulated separately.
- Conversion divides new paid subscriptions by visits. Churn divides cancellations from the opening subscriber base by its size. Card changes are relative to the preceding month.
- `src/data/catalog.ts` defines the reporting date, plan prices and risk rule. `src/data/customers.ts` creates the directory. `src/data/overview.ts` reconstructs monthly totals from lifecycle dates and supplies both activity feeds. `src/data/stats.ts` builds comparisons and sparklines.

## Where to make changes

- `src/app/dashboard` owns the dashboard layout and passes data to each page's components.
- `src/data` holds sample records and totals. Amounts are in US dollars, ratios are fractions, calendar dates use YYYY-MM-DD, and elapsed times are in minutes.
- `src/types` describes customers and analytics. Icon and color mappings live with their components.
- `src/components/customers/customers-table.tsx` renders both tables. `src/lib/directory.ts` filters and paginates the account list.
- `src/lib/format.ts` formats values for cards, tables and charts.

## Checks

```sh
pnpm test
pnpm run lint
pnpm run typecheck
pnpm run build
```

The tests use Node's built-in test runner. The production build fetches Inter through `next/font/google`. Run `pnpm start` after a successful build to preview production locally.
