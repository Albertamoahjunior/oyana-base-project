# oyana-base-project

A React app for managing users (list, create, view, edit, delete) with a ReqRes-compatible API, theme toggle, and toast notifications.

## Tech stack

- React 19, TypeScript, Vite 7
- TanStack React Query (data fetching and cache)
- Tailwind CSS 4, Lucide React, Sonner (toasts)

## Features

- Paginated user list with loading and error states
- Create, view (modal), edit, and delete users
- Light/dark theme toggle (persisted)
- Toast feedback for success and error

## Prerequisites

- Node.js 18+
- [pnpm](https://pnpm.io/) (project uses `pnpm-lock.yaml`)

## Getting started

1. Clone the repo and install dependencies:

   ```bash
   pnpm install
   ```

2. Set up environment variables. Copy `.env.example` to `.env` and adjust if needed:

   - **`VITE_SERVICE_API_URL`** – Optional. Defaults to `https://reqres.in/api`.
   - **`VITE_SERVICE_API_KEY`** – Optional. If set, sent as `x-api-key` header.

3. Run the dev server:

   ```bash
   pnpm dev
   ```

4. Build for production:

   ```bash
   pnpm build
   ```

5. Preview the production build locally:

   ```bash
   pnpm preview
   ```

## Scripts

| Command        | Description                          |
| -------------- | ------------------------------------ |
| `pnpm dev`     | Start the development server         |
| `pnpm build`   | Typecheck and production build       |
| `pnpm lint`    | Run ESLint                           |
| `pnpm preview` | Serve the production build locally  |

## Project structure

- **`src/components/`** – Reusable UI components (UserList, modals, Button, Input, etc.)
- **`src/hooks/`** – Custom hooks (useUser, useTheme)
- **`src/services/`** – API client (user.service)
- **`src/types/`** – TypeScript types

Linting is configured with ESLint and TypeScript; see `eslint.config.js` for the setup.
