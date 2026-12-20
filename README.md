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

Overview and Customers open on November 2026. Choose any inclusive range from December 1, 2025 through November 30, 2026, or use a preset and press Apply. Both pages share the range while navigating. Refresh requests the current route again and preserves the controls. A full browser reload restores the default period. Narrow displays keep the customer name, plan, status and monthly recurring revenue visible. Select a row or press Enter on its details button for the full record.

The directory supports search by name or email, combined plan and status filters, oldest or newest ordering, and pagination. On smaller screens, open Filters for plan, status and sort options. When the controls are collapsed, tap a selection below search to remove it. Reset returns to the first unfiltered page. These controls affect the directory only.

Each sparkline begins at the comparison value and ends at the current value. The samples between them slide both date boundaries forward, so conversion and churn represent comparable windows throughout. The badge shows the relative change between endpoints.

Monthly recurring revenue (MRR) uses a smooth area chart. The active users chart uses a stepped line for discrete closing counts. Each chart has its own daily, weekly, monthly or yearly interval. Weekly groups start at the beginning of the selection. Calendar groups include partial months and years. Each point is the closing balance for its group. When there is only one point, the chart compares the selected and previous closing balances.

Select Search or press `/` to find a customer. The bell opens activity history, and the profile menu switches between light, dark and system themes. Collapse the sidebar with the button beside Search to give tables more room. On phones the menu opens from the top left.

Both pages link to Activity and Acquisition in the navigation. The channel report includes user, account, subscription and MRR totals. In Overview, select a chart segment or its legend button to see a channel's user count and share. Select it again to restore the total.

The dashboard shows placeholders while pages and charts load. Refresh and CSV preparation announce their status. The transitions respect the operating system's reduced motion setting.

Export creates CSV files locally. The summary includes the selected period and its comparison. Daily balances, activity and acquisition downloads cover the report. On Customers, Matching customers includes every filtered result in the current sort order across all pages. No customer data is sent to a service.

The demo is read-only. Editing and the destinations under Coming soon are unfinished.

## How the sample data works

- The directory contains 2,486 fictional accounts. The generator uses a repeatable sequence and reserved example.com email addresses. Reloading the page gives the same records.
- MRR is the sum of active subscriptions at the report end. Trial and canceled accounts contribute zero. Customers include all three statuses. An account is at risk after at least 14 days of inactivity on an active plan. These accounts appear under both Active and At risk and retain their active status in the table and exports.
- Active users are simulated seats on active and trial accounts grouped by acquisition channel. Earlier sessions and usage are estimates. Reports ending on the latest demo day show times relative to 23:59 UTC. Earlier reports show calendar dates and UTC event times.
- Conversion divides new paid subscriptions by visits. Churn divides cancellations from the opening subscriber base by its size. Monthly visit totals are prorated for partial months. Full calendar months compare with the preceding calendar months. Other ranges compare with the previous span of equal length. Relative changes with a zero baseline display N/A.
- `src/data/catalog.ts` defines reporting limits, plan prices and risk rule. `src/data/customers.ts` creates the directory. `src/data/overview.ts` reconstructs daily balances from lifecycle dates and supplies both activity feeds. `src/data/stats.ts` builds comparisons and sparklines.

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
