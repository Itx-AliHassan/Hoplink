# Project: Hoplink — Complete Frontend Development

Act as a senior React frontend engineer, UI/UX implementation specialist, and software architect.

Your task is to build the complete frontend for **Hoplink**, a modern dynamic URL shortener SaaS platform.

You must create a production-quality, responsive React web application that integrates with my existing Express/MongoDB backend.

Do not build a generic SaaS template. Follow the exact brand identity, UI design requirements, API documentation, folder structure, and development rules provided below.

---

# 1. Project Overview

**Brand:** Hoplink  
**Tagline:** Short links. More control.

Hoplink is a dynamic URL shortener that allows users to:

- Create short URLs from long URLs.
- Change the destination of an existing short URL.
- Keep the same short URL even after changing its destination.
- Track total clicks.
- Manage shortened links.
- Create dynamic and private links.
- View link statistics.
- Manage their account and profile.

The application has two main sections:

1. Public website.
2. Authenticated application dashboard.

The website must feel like a real SaaS product.

# 2. Mandatory Development Rules

Follow these rules throughout development.

1. Use a proper and scalable folder structure.
2. Write reusable components instead of placing everything inside page files.
3. Use `.jsx` files only. Do not create `.js`, `.ts`, or `.tsx` files.
4. Use Clerk for ALL authentication functionality.
5. Use Clerk for registration, login, Google authentication, session management, JWT/session tokens, logout, password recovery, and authentication state.
6. After successful registration through Clerk, redirect users to `/registering`.
7. The `/registering` page must call the backend registration API.
8. Use Zod for frontend data validation.
9. Create `src/lib/schema.js` for all Zod validation schemas.
10. Use Tailwind CSS for all styling.
11. Use Material UI icons (`@mui/icons-material`).
12. Use Axios for API requests.
13. Use React Router DOM for navigation.
14. Use Anime.js for subtle and purposeful animations.
15. Create a waiting/loading experience for short-link redirects.
16. Follow the exact Hoplink color palette provided below.
17. Use Inter typography.
18. Use reusable loading, error, success, empty, and confirmation components.
19. Use React Hot Toast for notifications.
20. Never hardcode backend response data or pretend an API operation succeeded.
21. Never create frontend features that the backend does not support without clearly isolating them as future functionality.
22. Never use inline styles when Tailwind classes can achieve the same result.
23. Keep components focused and maintainable.
24. Avoid unnecessary dependencies.

Do not introduce TypeScript.

# 3. Official Brand Identity and Design System

This section is extremely important.

The Hoplink brand identity was already established. Do not redesign it or introduce a different visual direction.

## Official color palette

Use these exact HEX values:

| Name | HEX |
|---|---|
| Background | #090B0A |
| Secondary Background | #0D110F |
| Surface | #111613 |
| Elevated Surface | #171D19 |
| Primary Accent | #22C55E |
| Accent Hover | #16A34A |
| Primary Text | #F5F5F5 |
| Secondary Text | #A1A1AA |
| Muted Text | #64748B |
| Borders | #26332B |
| Success | #22C55E |
| Warning | #F59E0B |
| Danger | #EF4444 |

### Color usage

- `#090B0A`: Main website and application background.
- `#0D110F`: Secondary sections and sidebar backgrounds.
- `#111613`: Cards, panels, and form backgrounds.
- `#171D19`: Elevated cards, dropdowns, and modal surfaces.
- `#22C55E`: Primary buttons, active navigation, links, and important indicators.
- `#16A34A`: Hover states for primary green elements.
- `#F5F5F5`: Headings and important text.
- `#A1A1AA`: Body text and secondary information.
- `#64748B`: Muted labels and helper text.
- `#26332B`: Borders, separators, and subtle outlines.

Never replace this palette with blue, purple, cyan, or another green variation.

Do not introduce excessive gradients, glassmorphism, neon effects, or glowing borders.

## Typography

Use Inter.

Typography hierarchy:

- Large, bold hero headings.
- Clear page headings.
- Medium-weight section headings.
- Readable body text.
- Small muted labels and helper text.

## Logo

Use the established Hoplink connected-links logo direction.

The logo represents two connected geometric link segments.

Use:
- Green and white primary logo.
- Icon-only version for compact sidebar spaces.
- Appropriate favicon treatment.

Do not randomly replace the logo with another symbol.

## General visual style

- Premium SaaS.
- Minimal.
- Professional.
- Modern.
- Technical.
- Clean spacing.
- Subtle shadows.
- Consistent rounded corners.
- Subtle borders.
- Clear visual hierarchy.

# 4. Responsive Design Requirements

This is a WEB APPLICATION, not a mobile application.

Prioritize desktop design.

Primary design reference: 1440px desktop screen.

Support:
- Desktop.
- Laptop.
- Tablet.
- Mobile browsers.

The authenticated application must have a proper desktop sidebar.

On smaller screens, convert the sidebar into an appropriate responsive navigation system.

Do not design the entire dashboard as mobile cards.

Tables should use responsive alternatives such as horizontal scrolling or compact mobile layouts.

# 5. Technical Stack

Use exactly this development stack:

- React
- Vite
- React Router DOM
- Tailwind CSS
- Clerk React
- Axios
- Zod
- Material UI Icons
- React Hot Toast
- Anime.js

Do not add Redux, Zustand, TanStack Query, Formik, React Hook Form, or other unnecessary libraries.

Use React hooks and Context where appropriate.

# 6. Authentication Architecture — Clerk

Clerk is the ONLY authentication provider.

Do not implement custom JWT authentication.

Do not manually generate JWTs.

Do not create separate password storage or password verification logic.

Clerk handles:

- Registration.
- Login.
- Google sign-in.
- Email/password authentication.
- Password recovery.
- Password changes.
- Session creation.
- Session management.
- Session token generation.
- Session token refresh.
- Logout.
- Authentication state.
- Connected authentication accounts.

Use Clerk's official React SDK.

Use components and hooks such as:

- ClerkProvider.
- SignIn.
- SignUp.
- UserButton.
- useAuth.
- useUser.
- useClerk.

Follow the current Clerk React SDK API and use the correct configuration for the installed version.

## Clerk session token integration

The backend expects:

`Authorization: Bearer <clerk-session-token>`

Use Clerk's `getToken()` through `useAuth()` to retrieve the current session token.

Create a centralized Axios configuration.

Every protected API request must receive the latest available Clerk session token.

Do not store Clerk session tokens manually in localStorage or sessionStorage.

Do not implement a separate token refresh system. Let Clerk manage sessions and retrieve fresh tokens when needed.

Handle:
- Missing authentication.
- Expired sessions.
- Unauthorized API responses.
- User logout.
- Session loading.

# 7. Registration Workflow

This workflow is mandatory.

When a new user registers through Clerk:

1. Clerk completes the registration.
2. Clerk establishes the authenticated session.
3. Redirect the user to `/registering`.
4. Show a professional registration synchronization screen.
5. Retrieve the current Clerk session token.
6. Send a POST request to:

`/api/user/register-user`

7. Attach:

`Authorization: Bearer <clerk-session-token>`

8. Do not send a JSON request body.
9. Wait for the API response.
10. On successful registration, redirect to `/dashboard`.
11. If the API fails, display an appropriate error and provide a retry action.
12. Prevent accidental duplicate registration requests.

Backend registration already retrieves the user information from Clerk.

Do not send unnecessary user information in the request body.

For existing users who already have a MongoDB profile, do not repeatedly register them.

Use the profile API to determine whether a backend user exists.

If an authenticated user has no backend profile, send them through the registration synchronization workflow.

# 8. Complete Website Pages and Routes

Build all the following pages.

Do not stop at the pages already discussed. Include the additional states and utility pages required for a complete SaaS application.

## A. Public Website

### 1. Landing Page

Route: `/`

Sections:

- Navbar.
- Hero.
- URL shortening input.
- Product preview.
- Features.
- How it works.
- Benefits.
- Call to action.
- Footer.

Hero headline:

"Short links. More control."

Explain the dynamic URL functionality clearly.

Show a realistic product preview using the established Hoplink design.

### 2. Features Page

Route: `/features`

Explain:

- Short URL creation.
- Dynamic destination changes.
- Click tracking.
- Private links.
- Link management.

Only describe capabilities that actually exist.

### 3. How It Works Page

Route: `/how-it-works`

Explain:

1. Create a short link.
2. Share the link.
3. Change the destination when needed.
4. Monitor available click statistics.

### 4. Pricing Page

Route: `/pricing`

Create a pricing presentation only if pricing information is provided.

Do not invent subscriptions, prices, payment integrations, or premium features.

If no pricing model exists, create an appropriate coming-soon presentation instead of fake purchase functionality.

### 5. Contact Page

Route: `/contact`

Create a professional contact page.

Do not pretend to send messages without an actual backend endpoint or configured service.

### 6. Privacy Policy

Route: `/privacy`

Create a clearly structured placeholder policy that can later be replaced with legally reviewed content.

### 7. Terms of Service

Route: `/terms`

Create a structured placeholder document.

Do not invent legal guarantees.

## B. Authentication Pages

Create these exact files:

`src/pages/auth/sign-up/sign-up.jsx`

`src/pages/auth/sign-in/sign-in.jsx`

Additional pages:

- Forgot password.
- Password recovery.
- Authentication callback/loading state if required by Clerk.
- Unauthorized state.

Use Clerk's authentication components or official flows.

Customize their appearance to match Hoplink's original dark theme.

Do not create fake Google authentication buttons.

## C. Registration Synchronization

Route: `/registering`

File:

`src/pages/registering/registering.jsx`

Show:

- Hoplink logo.
- Registration progress.
- Account synchronization message.
- Loading animation.
- Success state.
- Error state.
- Retry action.

This page must implement the registration workflow described earlier.

## D. Authenticated Application

All authenticated pages must share the same dashboard layout.

### 1. Dashboard

Route: `/dashboard`

Include:

- Sidebar.
- Top navigation.
- Profile menu.
- Total Links.
- Total Clicks.
- Active Links only if a valid definition and backend support exist.
- Click activity visualization only if historical data is available.
- Recent links table.
- Quick Create Link action.

Available data may be aggregated from `/api/link/my-links`.

Do not invent click history or time-series values.

### 2. My Links

Route: `/links`

Include:

- Complete links table.
- Search.
- Client-side filtering.
- Sorting.
- Pagination.
- Short URL.
- Original URL.
- Click count.
- Creation date.
- Dynamic/private indicators.
- Copy action.
- Edit action.
- Delete action.
- Individual link analytics action.

Create Link and Edit Link must use modal dialogs, not separate pages.

### 3. Analytics Overview

Route: `/analytics`

Include:

- Total clicks.
- Link performance.
- Top-performing links.
- Available click statistics.
- Link selector.
- Individual link performance.

Important backend limitation:

The current backend only stores an aggregate `clicks` counter.

It does not currently provide:
- Historical click records.
- Unique visitors.
- Device information.
- Referrer information.
- Geographic information.
- Conversion tracking.

Do not invent these metrics or render fabricated charts.

Where a metric is unsupported, display an informative empty state or mark the feature as coming soon.

### 4. Individual Link Analytics

Route: `/analytics/:shortCode`

Use:

`GET /api/link/link/:shortCode`

Display:

- Short URL.
- Original destination.
- Total clicks.
- Creation date.
- Last updated date.
- Dynamic/private status.

Do not fabricate daily click activity.

### 5. Settings

Route: `/settings`

Create a settings layout with tabs or sections.

Include:

**Profile**
- First name.
- Last name.
- Email.
- Profile image.

**Security**
- Change password through Clerk.
- Session/security management where supported by Clerk.

**Connected Accounts**
- Google connection status.
- Manage connected accounts through Clerk.

**Account Management**
- Delete account.
- Logout.

Profile updates must use the backend API.

Password and connected account operations must use Clerk.

Account deletion must coordinate the backend deletion endpoint and Clerk's account deletion flow carefully. Never delete the Clerk account before handling a failed backend deletion in a way that leaves inconsistent records.

## E. Additional Utility Pages

These pages are required for a polished application.

### 1. Redirect Waiting Page

Route: `/r/:shortCode`

File:

`src/pages/redirect/redirect.jsx`

When someone opens a Hoplink short URL:

- Show Hoplink branding.
- Display a minimal redirecting message.
- Show a loading indicator.
- Process the redirect through the backend.
- Display a useful error state if the short code is invalid or the redirect fails.

The actual redirect endpoint is:

`GET /api/link/redirect/:shortCode`

Important: The backend returns an HTTP 302 redirect, not JSON.

Do not blindly use Axios expecting a JSON response.

Use browser navigation to the backend redirect endpoint when appropriate:

`window.location.assign(API_BASE_URL + "/api/link/redirect/" + shortCode)`

The waiting page must not interfere with the actual redirect.

Do not introduce a fake redirect delay that makes the user wait unnecessarily.

Also account for the fact that browser navigation to a 302 endpoint does not allow the React application to inspect the final destination response as a normal Axios response.

### 2. Not Found Page

Route: `*`

Create a professional 404 page.

Include:
- Hoplink branding.
- Clear error message.
- Back to dashboard or home action.

### 3. Server Error Page

Create a reusable error presentation for unexpected API and application errors.

### 4. Maintenance / Service Unavailable State

Create a reusable state for unavailable services.

Do not pretend the backend is working when requests fail.

### 5. Global Loading State

Create reusable loading components for:
- Initial application loading.
- Authentication loading.
- Dashboard data loading.
- Table loading.
- Modal submission.
- Registration synchronization.

# 9. Complete Backend API Integration

Use the following endpoints exactly.

Base API configuration:

`VITE_API_BASE_URL=http://localhost:8000`

Use Axios.

All protected requests must include the Clerk Bearer token.

## User APIs

### Register user

POST `/api/user/register-user`

No request body.

### Get profile

GET `/api/user/user-profile`

### Update profile

PUT `/api/user/update-user`

Body:

{
  "firstName": "Ali",
  "lastName": "Hassan",
  "email": "ali@example.com"
}

Only send fields being updated.

### Delete account

DELETE `/api/user/delete-user`

No request body.

## Link APIs

### Create link

POST `/api/link/create-link`

Body:

{
  "url": "https://example.com",
  "isDynamic": false,
  "isPrivate": false
}

### Redirect

GET `/api/link/redirect/:shortCode`

Public endpoint.

Returns HTTP 302.

### Get all user links

GET `/api/link/my-links`

### Get individual link

GET `/api/link/link/:shortCode`

### Update link

PUT `/api/link/update-link/:shortCode`

Body:

{
  "url": "https://example.com/new-destination",
  "isDynamic": true,
  "isPrivate": false
}

Send only the fields being changed.

### Delete link

DELETE `/api/link/delete-link/:shortCode`

No request body.

## Backend integration requirements

Create a clean API service layer.

Suggested files:

- `src/services/api.js`
- `src/services/userService.jsx`
- `src/services/linkService.jsx`

If using `.jsx` for service modules, follow the mandatory JSX-only file requirement.

Centralize:
- Base URL.
- Authorization headers.
- Error handling.
- Request configuration.

Never duplicate API URLs across components.

# 10. Important Backend Limitations and Warnings

The backend README identifies several existing issues.

The frontend must be written around the documented API contract, but do not silently hide backend problems.

### Issue 1: Link ownership queries

Some backend controllers query the `user` property even though the model stores `userId`.

This can break:
- Fetch all links.
- Update link.
- Delete link.
- Fetch individual link.

Do not create fake frontend workarounds.

Report these issues clearly and use the API contract as intended.

### Issue 2: Update validation

The backend update controller may reject valid partial updates because of a mismatch between its Zod validation and the full link schema.

If update requests fail, show a proper error.

Do not pretend the link was updated.

### Issue 3: Analytics limitations

The backend only tracks total clicks.

Do not fabricate:
- Daily click charts.
- Unique visitor counts.
- Referrer breakdowns.
- Device breakdowns.

### Issue 4: Link fields

The backend does not expose:
- Custom aliases.
- Link expiration.
- Link pause/resume.
- Link status.
- Password-protected links.
- Custom QR codes.

Do not implement these as working features.

The link model includes:
- `originalUrl`
- `shortCode`
- `clicks`
- `isDynamic`
- `isPrivate`
- `userId`
- `shortLink`
- `createdAt`
- `updatedAt`

Use the actual response structure.

# 11. Link Creation and Editing UX

## Create Link Modal

Use a modal popup.

Fields:

- Original destination URL.
- Dynamic link toggle.
- Private link toggle.

Buttons:
- Cancel.
- Create Link.

After successful creation:

- Display success toast.
- Show the generated short URL.
- Provide Copy button.
- Refresh the links list.
- Close or transition the modal appropriately.

Do not include a custom alias field because the current backend does not support custom aliases.

## Edit Link Modal

Fields:

- Existing short URL (read-only).
- New destination URL.
- Dynamic link toggle.
- Private link toggle.

The short code must remain unchanged.

After successful update:
- Show success toast.
- Refresh link data.
- Preserve the original short URL.

## Delete Confirmation

Before deleting:
- Display a confirmation dialog.
- Explain that deletion is permanent.
- Call the delete endpoint only after confirmation.
- Update the UI after successful deletion.

# 12. Zod Validation

Create:

`src/lib/schema.js`

Create reusable schemas for:

- Sign-up-related frontend fields if needed.
- Sign-in-related frontend fields if needed.
- Profile updates.
- URL creation.
- URL updates.
- Email validation.
- Password validation where applicable.

Clerk remains responsible for authentication validation.

Use Zod before sending applicable API requests.

URL validation must accept valid HTTP and HTTPS URLs.

Do not accept arbitrary protocols such as `javascript:`.

# 13. Folder Structure

Use a scalable and organized folder structure.

Recommended starting structure:

src/
│
├── assets/
│   ├── images/
│   └── logo/
│
├── components/
│   ├── common/
│   │   ├── Logo.jsx
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Loader.jsx
│   │   ├── ErrorState.jsx
│   │   ├── EmptyState.jsx
│   │   ├── ConfirmDialog.jsx
│   │   └── Modal.jsx
│   │
│   ├── landing/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Features.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Benefits.jsx
│   │   ├── CTA.jsx
│   │   └── Footer.jsx
│   │
│   ├── dashboard/
│   │   ├── Sidebar.jsx
│   │   ├── Topbar.jsx
│   │   ├── ProfileMenu.jsx
│   │   ├── StatCard.jsx
│   │   └── RecentLinks.jsx
│   │
│   ├── links/
│   │   ├── LinksTable.jsx
│   │   ├── LinkRow.jsx
│   │   ├── LinkActions.jsx
│   │   ├── CreateLinkModal.jsx
│   │   ├── EditLinkModal.jsx
│   │   └── DeleteLinkModal.jsx
│   │
│   └── analytics/
│       ├── AnalyticsCard.jsx
│       └── TopLinks.jsx
│
├── pages/
│   ├── auth/
│   │   ├── sign-in/
│   │   │   └── sign-in.jsx
│   │   └── sign-up/
│   │       └── sign-up.jsx
│   │
│   ├── registering/
│   │   └── registering.jsx
│   │
│   ├── landing/
│   │   └── landing.jsx
│   │
│   ├── dashboard/
│   │   └── dashboard.jsx
│   │
│   ├── links/
│   │   └── links.jsx
│   │
│   ├── analytics/
│   │   ├── analytics.jsx
│   │   └── linkAnalytics.jsx
│   │
│   ├── settings/
│   │   └── settings.jsx
│   │
│   ├── redirect/
│   │   └── redirect.jsx
│   │
│   ├── features/
│   │   └── features.jsx
│   │
│   ├── how-it-works/
│   │   └── howItWorks.jsx
│   │
│   ├── pricing/
│   │   └── pricing.jsx
│   │
│   ├── contact/
│   │   └── contact.jsx
│   │
│   ├── legal/
│   │   ├── privacy.jsx
│   │   └── terms.jsx
│   │
│   └── errors/
│       ├── notFound.jsx
│       └── serverError.jsx
│
├── layouts/
│   ├── PublicLayout.jsx
│   ├── AuthLayout.jsx
│   └── AppLayout.jsx
│
├── routes/
│   ├── authRoutes.jsx
│   ├── appRoutes.jsx
│   └── index.jsx
│
├── services/
│   ├── api.js
│   ├── userService.jsx
│   └── linkService.jsx
│
├── hooks/
│   ├── useUser.jsx
│   └── useLinks.jsx
│
├── context/
│   └── AppContext.jsx
│
├── lib/
│   ├── schema.js
│   └── utils.js
│
├── styles/
│   └── index.css
│
├── App.jsx
└── main.jsx

You may improve this structure when necessary, but keep it organized and avoid creating unnecessary files.

IMPORTANT ROUTING NAMING RULE:

The route filenames and exported function names must be:

`authRoutes.jsx` → `AuthRoutes()`

`appRoutes.jsx` → `AppRoutes()`

`index.jsx` → central route composition.

Do not export both functions as `routes()`.

Keep public, authentication, and protected application routing separate.

# 14. Routing and Protected Pages

Use React Router DOM.

Create:

- Public routes.
- Authentication routes.
- Protected application routes.
- Redirect routes.
- Fallback routes.

Unauthenticated users must not access protected dashboard pages.

Authenticated users should be redirected away from login and registration screens where appropriate.

Handle loading while Clerk initializes.

Handle the registration synchronization state separately from ordinary dashboard authentication.

# 15. Dashboard UI Requirements

The dashboard must use a consistent desktop-first layout.

### Sidebar

Include:
- Hoplink logo.
- Dashboard.
- My Links.
- Analytics.
- Settings.
- Logout.

Clearly indicate the active route.

### Topbar

Include:
- Page title or breadcrumbs.
- Search where appropriate.
- Notifications only if meaningful functionality exists.
- Clerk profile menu.

### Dashboard content

Include:
- Statistics cards.
- Link management preview.
- Quick Create Link action.
- Recent activity based only on available data.

Do not add decorative charts with fabricated statistics.

# 16. Animations

Use Anime.js carefully.

Appropriate animations:
- Hero entrance.
- Subtle section reveals.
- Modal appearance.
- Dropdown appearance.
- Small button interactions.
- Loading indicator animations.

Avoid:
- Excessive bouncing.
- Constant background animations.
- Long page transitions.
- Animations that interfere with accessibility.

Respect reduced-motion preferences.

# 17. UX States

Every API-connected page must support:

### Loading
Display skeletons or loaders.

### Empty
Explain that no data exists and provide a useful action.

### Error
Display meaningful errors and retry actions when appropriate.

### Success
Show confirmation through React Hot Toast.

### Disabled
Disable buttons while requests are processing.

### Validation
Show field-level validation errors.

Never leave a user staring at a blank page when an API request fails.

# 18. Environment Variables

Create a `.env.example` file.

Required frontend environment variables:

VITE_API_BASE_URL=http://localhost:8000

VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

Never expose Clerk secret keys in frontend code.

Never commit actual credentials.

# 19. Code Quality Rules

- Use clear and meaningful component names.
- Keep components small.
- Avoid deeply nested conditional JSX.
- Avoid duplicated logic.
- Use reusable utility functions.
- Use proper error handling.
- Clean up animation instances and event listeners.
- Avoid unnecessary re-renders.
- Use semantic HTML.
- Ensure keyboard accessibility.
- Use appropriate ARIA attributes.
- Keep API logic outside UI components.
- Keep authentication logic centralized.
- Avoid giant components.
- Avoid placeholder functionality presented as complete functionality.

# 20. Development Workflow

Do not attempt to create the entire application in one giant implementation step.

Follow this development order:

**Stage 1 — Project Setup**
- Inspect the existing frontend repository.
- Check installed dependencies.
- Configure Vite.
- Configure Tailwind CSS according to the installed version.
- Configure Clerk.
- Configure React Router.
- Configure Axios.
- Configure global design tokens.
- Create the folder structure.

**Stage 2 — Shared Components**
- Logo.
- Buttons.
- Inputs.
- Modals.
- Loaders.
- Toasts.
- Layouts.
- Sidebar.
- Topbar.

**Stage 3 — Public Website**
- Landing.
- Features.
- How It Works.
- Pricing.
- Contact.
- Legal pages.

**Stage 4 — Authentication**
- Sign In.
- Sign Up.
- Clerk integration.
- Registration synchronization.
- Protected routes.

**Stage 5 — Main Application**
- Dashboard.
- My Links.
- Create Link modal.
- Edit Link modal.
- Delete confirmation.
- Analytics.
- Settings.

**Stage 6 — Utility Pages**
- Redirect waiting page.
- Error pages.
- Empty states.
- Loading states.

**Stage 7 — Quality Assurance**
- Test all API integrations.
- Test Clerk authentication.
- Test protected routes.
- Test registration synchronization.
- Test responsive layouts.
- Test forms and validation.
- Test modal interactions.
- Test redirects.
- Fix console errors.
- Fix broken imports.
- Verify all pages.

# 21. How You Must Work

Before writing code:

1. Inspect the existing frontend project.
2. Inspect its package.json.
3. Identify existing dependencies.
4. Inspect the backend README/API contract.
5. Understand the current folder structure.
6. Identify potential backend limitations.
7. Present a short implementation plan.

Then begin development.

Do not ask me to repeat information already included in this prompt.

Do not rewrite or modify my backend automatically.

If you discover a backend issue that prevents frontend functionality, explain the issue and the required backend fix.

Do not silently invent endpoints.

Do not claim that a feature works until it has actually been implemented and tested.

Keep the development focused and move through the stages systematically.

# Final Objective

Build Hoplink as a complete, professional, responsive SaaS web application.

The final result must:

- Match the established Hoplink brand identity.
- Use the exact original color palette.
- Have a consistent desktop-first interface.
- Use Clerk for all authentication.
- Integrate with the documented Express API.
- Have reusable React components.
- Have clean architecture.
- Handle all application states.
- Avoid fake analytics and unsupported features.
- Be maintainable and ready for future expansion.

Remember:

**Hoplink — Short links. More control.**

The original dark emerald visual identity is mandatory. Do not redesign it.