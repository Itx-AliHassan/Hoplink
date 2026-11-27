# Hoplink Design System

## Brief

Hoplink is a compact URL shortener. The audience is people sharing links quickly.
The one job is: turn a pasted destination into a short, copyable hop.

Assumptions:
- No backend exists, so shortening is a clearly isolated mock interaction.
- "hoplink.vercel.app" is a demo host until the owner supplies a real domain.
- The interface is in English.

## Concept Card

Idea: A long link becomes a short journey between two points.
Metaphor: Rail routing. A destination is an endpoint; Hoplink is the direct crossing.
Signature: The route mark in the form resolves from one long node chain to a short amber bridge
while the mock link is generated.
Emotion: Precise, calm, direct.
Motion verb: Snap and settle, like a route locking into place.
Screenshot: The amber "hop" bridge spanning two black terminals, with the short URL beneath it.
Anchor: The product reduces a route while keeping one destination in place.

## Three concept trials

1. "One rail line": a short URL is a direct route with a continuously moving amber signal.
   Scores: originality 4, fit 5, feasibility 5, portability 2.
2. "Postal stamp": the short link is printed, perforated and copied. Scores: 3, 4, 4, 3.
3. "Cut line": the interface visibly trims the URL character by character. Scores: 4, 4, 3, 4.

Selected: "One rail line". It maps directly to Hoplink's name and shortening mechanic, and its
rail rules can span the page, result card, 404 and Coming Soon states.

## Art Direction

Palette:
- Ground: #101010
- Raised surface: #171717
- Ink: #F5F5F5
- Muted: #A3A3A3
- Line: rgba(245,245,245,0.12)
- Accent: #F59E0B
- Accent light: #FBBF24
- Success: #22C55E
- Error: #EF4444

Type:
- Display and text: one family, General Sans via Fontshare, because its friendly Swiss voice fits
  a lightweight utility.
- Numerals and status labels: Geist Mono via Google, only for the mock route code and metadata.
- Display line-height 0.94, tracking -0.045em.
- Body 16 px, line-height 1.55.

Grid:
- 12-column desktop grid, 4-column phone grid.
- 24 px gutters; outer margins 24 px on phones, 32 px on desktop.
- Header and footer carry the route frame. Main content is a centered 720 px utility rail.

Shape:
- Radius 14 px for surfaces, 999 px for utility controls.
- One 1 px rule language throughout.

Motion:
- Ease: cubic-bezier(0.16, 1, 0.3, 1).
- Hover and press: 180 to 280 ms.
- Route transition: 700 ms.
- Idle: the amber signal dot travels a 48 px rail once every 2.8 seconds.
- Reduced motion: no route travel, no line reveal; content remains visible.

Genericness test:
A generic model would put a card over a gradient and add three feature cards. This build instead
uses a one-line routing diagram, a single compact utility rail, and route-state feedback.

## Composition

Home:
```
[ tiny route mark ]     [ Home ] [ Coming Soon ]
[              HOPLINK             ]
[ Paste a destination. We make the route short. ]
[ ORIGIN ---- signal ---- HOP ---- DESTINATION ]
[ URL input                      [ Make it short ] ]
[ result rail: hoplink... /  Copy  ]
```

Coming Soon:
```
[ route stops / amber dot ]
[ THIS ROUTE IS NOT OPEN ]
[ text ] [ Return home ]
```

404:
```
[ 404 ]
[ Off route ]
[ The address ended before a destination was found. ]
[ Back to Hoplink ]
```
