# Youth Insight

The official website for **Youth Insight** — a non-profit students' organisation
in Islamabad & Rawalpindi — built with **Next.js (App Router) + Supabase**.

Every part of the public site is managed from the **Admin / SuperAdmin** portals:
page content, team, chapters, events, gallery, news & articles, resources, FAQs,
members & approvals, registration codes and contact messages.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000 (runs with built-in seed content)
```

To enable accounts, the member portal and the admin CMS, connect Supabase —
see **[SETUP.md](./SETUP.md)** for the full guide (env vars, SQL migration, seed,
and creating your first SuperAdmin).

## Tech

- Next.js 16 · React 19 · TypeScript
- Tailwind CSS v4 (teal + orange Youth Insight brand)
- Supabase (Postgres, Auth, Row-Level Security)

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run gen:seed` | Regenerate `supabase/seed.sql` from `src/lib/seed.ts` |

See **[SETUP.md](./SETUP.md)** for roles, approvals and content management.
