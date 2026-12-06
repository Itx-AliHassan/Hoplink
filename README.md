# Hoplink frontend

Hoplink is a React/Vite frontend for creating and managing short URLs. Its central interaction
is a stable short address connected to a destination that can change.

## Run locally

1. Install dependencies with `bun install` (or `npm install`).
2. Copy `.env.example` to `.env.local`.
3. Set `VITE_CLERK_PUBLISHABLE_KEY` to the publishable key from your Clerk application.
4. Set `VITE_API_BASE_URL` to the backend origin. It defaults to `http://localhost:8000`.
5. Set `VITE_SITE_URL` to the public frontend origin before production builds to generate the
   canonical URLs and sitemap.
6. Start Vite with `bun run dev` (or `npm run dev`).

The backend and Clerk application must be configured separately. Only the Clerk **publishable**
key belongs in this frontend. Never add a Clerk secret key here.

## Commands

- `bun run dev` starts the local development server.
- `bun run build` creates the production build in `dist/`.
- `bun run preview` serves the production build locally.
- `bun run lint` runs ESLint.

## Structure

- `src/routes/` separates public, Clerk-authenticated, and application route composition.
- `src/services/` contains the Axios client and API methods. The latest Clerk session token is
  attached to protected requests at request time.
- `src/pages/` contains public, authentication, account synchronization, workspace, and utility
  pages.
- `src/components/` contains shared UI and link-management components.
- `src/lib/schema.js` contains Zod request validation schemas.
- `DESIGN.md` records the design concept and known backend limitations.

## Backend contract and limitations

The UI uses the documented `/api/user/*` and `/api/link/*` routes. It does not fabricate click
history, visitor attributes, pricing, or contact delivery. The current backend needs attention:

- Link ownership reads use `user` even though the model stores `userId`; list, detail, update,
  and delete operations can fail.
- Stored short URLs are built at `/redirect/:shortCode`, while the API redirect handler is mounted
  at `/api/link/redirect/:shortCode`. The frontend's `/r/:shortCode` route forwards to the
  documented API redirect endpoint.
- `isPrivate` is stored but is not enforced by the redirect handler. The UI describes it only as
  a stored flag, not as access protection.
- The backend CORS allowlist should match frontend origins exactly; configured trailing slashes
  can prevent browser requests from matching the request's `Origin` header.
- Partial link updates may fail backend validation, and falsy update values may not persist. The
  UI sends only changed fields and checks the response before reporting an update.
- The account deletion handler deletes the Clerk user before the MongoDB profile. The frontend
  leaves deletion unavailable until the backend safely orders those operations.
- Redirect requests return HTTP 302. A browser navigation cannot expose the final response to the
  SPA, so invalid-code error presentation must be handled by the backend.

The privacy and terms pages are explicitly marked draft placeholders. Replace them with legally
reviewed documents before launch. The production URL, hosting provider, and API deployment URL
must be supplied by the deployer.
