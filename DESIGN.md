# Hoplink design brief

## Brief

Hoplink is a link-management product for people who need a stable shareable URL and the ability
to change its destination later. The site should explain that distinction quickly, help visitors
create an account, and give signed-in users an honest view of their links and aggregate clicks.
The existing React/Vite project, Clerk, the documented API, and the supplied emerald palette are
constraints. Inter is retained as required by the product identity.

## Concept

Three territories were considered:

| Territory | Idea and signature | Emotion and screenshot | Anchor | Originality / fit / feasibility / portability |
|---|---|---|---|---|
| Product behavior | A short address is a fixed point connected to a destination that can move; editing a link visibly reroutes that connection without changing the address. | Calm control; a link row showing its unchanged short code beside its newly routed destination. | Dynamic links keep the same short URL after the destination changes. | 4 / 5 / 5 / 2 |
| Link material | Treat every short URL as a compact address label; a clean label expands into the destination and click count. | Precision; a concise address ledger with legible destination names. | The product manages addresses, not pages or campaigns. | 3 / 4 / 5 / 3 |
| Name | “Hop” is a deliberate handoff: show a route leaving one stable address and arriving at its current destination. | Confidence; a route preview between `hop.link` and a readable destination. | Hoplink's name and URL-forwarding function. | 3 / 4 / 4 / 4 |

Chosen: **Fixed address, moving destination.** It depends on the product's actual dynamic-link
behavior, rather than a generic SaaS motif.

### Concept card

- **Idea:** Keep a shareable address fixed while its destination remains under the owner's control.
- **Metaphor:** A precise routing board connecting one stable address to its current destination.
- **Signature:** Editing a destination preserves the short-code column and updates the route
  preview and data; uses the same compact route-line motif in the product preview and link table.
- **Emotion:** Quiet confidence and control.
- **Motion verb:** Reroute: labels slide into alignment and the connector resolves to its new endpoint.
- **Screenshot:** The hero product preview showing a stable short link connected to an editable destination.

## Art direction

- **Palette:** Background `#090B0A`, secondary background `#0D110F`, surface `#111613`,
  elevated surface `#171D19`, accent/success `#22C55E`, accent hover `#16A34A`, primary text
  `#F5F5F5`, secondary text `#A1A1AA`, muted `#64748B`, borders `#26332B`, warning `#F59E0B`,
  danger `#EF4444`. These are the supplied Hoplink brand values.
- **Type:** Inter, as required. Display sizes use tight tracking and compact line-height; body
  text remains 16px or larger with generous leading; UI labels use readable 12–14px text.
- Inter is self-hosted from Google Fonts in four static weights under the SIL Open Font License;
  this avoids a third-party font request in the page runtime.
- **Grid:** 12-column desktop frame with consistent 24px gutters; mobile collapses into a single
  readable column and converts persistent navigation into a compact menu.
- **Shape:** 12px card and field corners; 999px only for status pills and compact action controls.
- **Motion:** Short, eased transitions (180–320ms); small route-line and arrow translations,
  reduced-motion support. The product's interactions carry the concept; no ambient animation is
  needed at rest.

### Composition plan

```text
Public home / hero (poster + product preview)
  ┌──────────────────────────────────────────────────────────┐
  │ Hoplink                                        Features  │
  │ Short links. More control.        [stable URL] ──→ [URL] │
  │ Description + create account       Edit destination      │
  └──────────────────────────────────────────────────────────┘

How it works (numbered route sequence, not metric cards)
  [Create] ─────── [Share] ─────── [Reroute] ─────── [Measure]

Features (asymmetric split)
  Stable address / dynamic destination │ link management

Dashboard (data-first ledger)
  Sidebar │ total links / total clicks
         │ latest links with stable code and destination

Links (filter bar + sortable, paginated table)
  Short address │ destination │ clicks │ type │ actions

Analytics (ranked list + explicit limits)
  Aggregate clicks only │ no invented timeline or visitor metrics

Footer (compact routing endpoint)
  Hoplink / navigation / legal
```

Genericness test: a stock SaaS layout would not give the short-code/destination relationship a
specific role. The address ledger and connector motif make that product behavior visible, while
the palette and Inter remain unchanged to respect the established identity.

## Honest limitations

- Pricing and contact delivery are not documented backend capabilities; both are presented as
  informative pages, not working purchase or message forms.
- Analytics are limited to the aggregate `clicks` field returned by the API.
- The backend currently queries `user` for link ownership although the model stores `userId`;
  affected list/detail/update/delete calls may fail until the backend query is corrected.
- The backend constructs stored short URLs at `/redirect/:code`, while its redirect route is
  mounted at `/api/link/redirect/:code`. The frontend shares its own `/r/:code` route, which
  performs one browser navigation to the documented API redirect endpoint.
- The backend stores `isPrivate` but its redirect controller does not enforce the flag. The
  interface identifies the flag without describing it as access protection.
- Backend CORS origins include trailing slashes for the local Vite origin and one deployment
  origin, while browsers send origins without trailing slashes. The backend must normalize and
  allow the actual frontend origins.
- A browser navigation to the redirect API cannot expose its final HTTP response to the SPA.
  The redirect waiting route therefore performs one direct navigation; the backend must return a
  user-facing error page if invalid-code errors need branded presentation.
- Public routes are split from the Clerk-authenticated workspace so visitors do not download
  authentication and dashboard code before they need it.
- The backend's account-deletion controller deletes the Clerk user before deleting the MongoDB
  profile. The frontend does not invoke this unsafe operation; account deletion stays unavailable
  until the backend orders deletion safely.
- Link update validation may reject partial updates; failures remain visible to the user.
- No historical click records or time-series data are available, so no click chart is fabricated.
