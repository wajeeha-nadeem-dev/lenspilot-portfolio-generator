# LensPilot Portfolio Generator

LensPilot is a React and Vite portfolio builder. The current account foundation uses Supabase Auth with Google OAuth and Supabase Postgres for user-owned portfolio drafts.

## Local setup

```bash
npm install
npm run dev
```

Create a `.env.local` file in the project root:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

The app still starts without these variables, but Google sign-in and cloud persistence remain disabled.

## Supabase setup

1. Create a Supabase project and enable Google under **Authentication > Providers**.
2. Add `http://localhost:5173` and your production origin to the Google OAuth redirect allowlist.
3. Apply `supabase/migrations/20260909000000_initial_portfolio_platform.sql` with the Supabase CLI or SQL editor.
4. Promote an administrator by running this from the Supabase SQL editor after that user has signed in:

```sql
update public.profiles
set role = 'admin'
where id = (select id from auth.users where email = 'admin@example.com');
```

The migration creates profile, portfolio, asset, and analytics tables with Row Level Security. Users can only manage their own records. Anonymous readers can only read portfolios where `is_public = true`.

## Current account flow

- Google sign-in is required before a portfolio can be created.
- The authenticated home is the user dashboard.
- Multiple portfolio records are supported per account.
- Completed portfolio data is saved to `public.portfolios` before the preview opens.
- `/admin` exposes the initial role-protected aggregate dashboard for administrators.
- Existing browser-local portfolios are not migrated.

The next persistence slice will add draft autosave, Storage-backed image/resume uploads, explicit publishing with public slugs, and public portfolio rendering.

## Build

```bash
npm run build
```

The production bundle currently includes the existing Three.js experience and may emit a large-chunk warning from Vite.

## Original Vite notes

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
