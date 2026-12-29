<div align="center">
  <img src="src/assets/Full-logo.png" alt="HopLink" width="280" />
  <h1>HopLink</h1>
  <p><strong>Short links. More control.</strong></p>
  <p>Create clean short links and update dynamic destinations anytime without changing the URLs you have already shared.</p>
  <p><a href="https://hoplink.netlify.app/">Visit HopLink</a></p>
</div>

## Screenshots

| Dashboard | Analytics |
| --- | --- |
| ![HopLink dashboard](https://i.ibb.co/MDBDg0Yp/Dash-Board.png) | ![HopLink analytics](https://i.ibb.co/XZN2cLcN/Analytics.png) |

### My Links

![HopLink My Links page](https://i.ibb.co/q3mTMh4B/My-Links.png)

## Features

- **Dynamic links:** Change a destination while keeping the same short URL and its cumulative click total.
- **Static links:** Lock a destination when you need a permanent reference.
- **Link management:** Search, filter, sort, and view links as cards or a table; copy, edit, and delete links.
- **Dashboard and analytics:** See link totals, link types, and cumulative clicks, including top-performing links.
- **Privacy controls:** Choose whether a link is private when creating or editing it.
- **Account management:** Sign in with Clerk using email or Google, manage your profile, and delete your account.
- **Responsive interface:** Manage links from desktop or mobile.

> [!NOTE]
> Analytics currently show cumulative click totals only. Historical charts, referrer data, and time-range reports are not available.

## Getting started

### Requirements

- [Bun](https://bun.sh/) (the project uses `bun.lock`)
- A configured [Clerk](https://clerk.com/) application
- A HopLink-compatible backend API

### Installation

```bash
git clone https://github.com/Itx-AliHassan/Hoplink.git
cd Hoplink
bun install
```

Create a `.env.local` file in the project root:

```dotenv
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_BACKEND_URL=https://your-backend.example.com
# Optional: used to construct short URLs from a short code.
VITE_SITE_URL=http://localhost:5173
```

Configure Clerk’s sign-in methods and allowed development URL for your application. Set `VITE_BACKEND_URL` to the backend API base URL; the backend must provide the link and account endpoints used by the app and allow requests from the frontend origin.

Start the development server:

```bash
bun run dev
```

Vite prints the local URL in the terminal.

## Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Vite development server |
| `bun run build` | Create a production build in `dist/` |
| `bun run preview` | Preview the production build locally |
| `bun run lint` | Run ESLint |

## Project structure

```text
src/
├── components/   # Shared UI, auth, layouts, and link components
├── hooks/        # Link and user-profile data hooks
├── lib/          # Validation, formatting, search, and statistics
├── pages/
│   ├── auth/     # Sign-in, sign-up, and OAuth callback
│   ├── dashboard/# Dashboard, links, analytics, and settings
│   └── public/   # Home, about, contact, and short-link redirect
└── assets/       # Logos and other project images
```

## Tech stack

- React 19 and React Router
- Vite
- Material UI and Tailwind CSS
- Clerk authentication
- Axios and Zod
