# Hoplink

<div align="center">
  <img src="./src/assets/logo/hoplink-logo.png" alt="Hoplink logo" width="96" />

  **Short links. More control.**

  Create, manage, and reroute short URLs with a responsive React workspace.
</div>

## Overview

Hoplink is a URL-shortening frontend built with React and Vite. It provides public marketing pages, Clerk authentication, protected link management, aggregate click analytics, and short-code redirects backed by an external API.

## Features

- Create short links from HTTP or HTTPS destinations
- Update a dynamic link's destination without changing its short address
- View aggregate clicks and the most-clicked links
- Manage, edit, and delete links from a protected workspace
- Sign in, register, and recover accounts through Clerk
- Responsive dark interface with accessible loading, error, and empty states
- SEO metadata, sitemap, robots, and custom 404 assets

> [!NOTE]
> The current analytics view reports aggregate `clicks` counters exposed by the API. It does not generate historical timelines or visitor, device, referrer, or geographic data.

## Tech Stack

- React 19 and React Router
- Vite 8
- Tailwind CSS 4
- Material UI and Material UI Icons
- Clerk authentication
- Axios
- Zod
- ESLint

## Prerequisites

- Node.js 20 or newer
- npm or Bun
- A running Hoplink API
- A Clerk publishable key for authentication

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/Itx-AliHassan/Hoplink.git
   cd Hoplink/Frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

   Bun is also supported:

   ```bash
   bun install
   ```

3. Create a local environment file:

   ```bash
   cp .env.example .env.local
   ```

4. Set the environment variables described below.

5. Start the development server:

   ```bash
   npm run dev
   ```

   Open the URL printed by Vite, usually `http://localhost:5173`.

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Yes | Backend API origin. Defaults to `http://localhost:8000`. |
| `VITE_CLERK_PUBLISHABLE_KEY` | For workspace access | Clerk publishable key beginning with `pk_test_` or `pk_live_`. |
| `VITE_SITE_URL` | Optional | Production site origin used for sitemap and robots metadata. Use an origin only, with no path. |

Example `.env.local`:

```dotenv
VITE_API_BASE_URL=http://localhost:8000
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key
VITE_SITE_URL=https://hoplink.example.com
```

When Clerk is not configured, public pages remain available and protected workspace routes display an authentication configuration state.

## API Integration

The frontend uses Axios and sends Clerk session tokens as bearer tokens. API requests are handled through `src/services/api.jsx`.

| Operation | Endpoint |
| --- | --- |
| Create link | `POST /api/link/create-link` |
| List current user's links | `GET /api/link/my-links` |
| Get link by short code | `GET /api/link/link/:shortCode` |
| Update link | `PUT /api/link/update-link/:shortCode` |
| Delete link | `DELETE /api/link/delete-link/:shortCode` |
| Redirect | `GET /api/link/redirect/:shortCode` |
| User profile | `/api/user` routes in `src/services/userService.jsx` |

## Routes

Public routes include `/`, `/features`, `/how-it-works`, `/pricing`, `/contact`, `/privacy`, and `/terms`.

Authentication routes include `/auth/sign-in/*`, `/auth/sign-up/*`, `/auth/forgot-password`, `/auth/sso-callback`, and `/auth/unauthorized`.

Protected workspace routes include `/dashboard`, `/links`, `/analytics`, `/analytics/:shortCode`, and `/settings/*`. Short links resolve through `/r/:shortCode`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```text
src/
├── assets/         # Images and brand assets
├── components/     # Shared and feature UI components
├── context/        # Authentication and application state
├── hooks/          # Reusable React hooks
├── layouts/        # Public, authentication, and workspace layouts
├── lib/            # Shared utilities and validation schemas
├── pages/          # Route-level public and protected pages
├── routes/         # Route definitions and workspace guards
├── services/       # Axios client and API services
└── styles/         # Global application styles
```
