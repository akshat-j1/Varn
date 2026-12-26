# Context (keep under 60 lines)
Product: mobile-first catalogue for Indian gold jewellery sellers who only have Instagram pages.
Users: buyers on phones (main), sellers uploading stock.
UI text: Hinglish in Latin script, simple and polite.
Priority: sharp, true-to-life product photos > speed > animation.

## Stack
Next.js (App Router), TypeScript, Tailwind, motion, react-zoom-pan-pinch, Supabase.

## Theme: velvet jewellery tray
maroon #4A0E1F (header, buttons), ivory #FBF7F0 (page), plum #1C0B12 (zoom view),
text #2A1B1E, antique gold #A8842C (thin accents only).
Fonts: Rozha One (headings), Mukta (text).

## Rules
Design for 360px width first, then laptop. Touch targets 44px+.
Respect prefers-reduced-motion. No filters or tints on product photos.
Show weight, purity, HUID, availability. Price is "on request".

## Log (newest first, keep 10)
- Fixed shared layoutId & TiltPhotoFrame scope (main photo only, swipe-safe tilt), scroll restoration on back, full shop name header without redundant catalogue link, removed styleguide links from buyer pages, and capped ZoomViewer maxScale to natural pixel width. Lint & build pass; awaiting Chrome remote debugging for 360px/1440px screenshots.
- Completed prompts 1–7: design system & /styleguide, Hinglish copy.ts, ProductGrid/Card & detail route with motion transition, Gallery/ZoomViewer polish, WhatsAppButton & product facts, TiltPhotoFrame; fixed ESLint and TypeScript issues; lint and build pass.
- Added swipeable photo previews and a plum zoom viewer with on-demand full-size photos. Build, scoped lint, and 360px Chrome checks passed. Full lint still flags existing skill scripts.
- Scaffolded five blank routes, catalogue types, and eight sample products. Build and scoped lint passed. Full lint flagged existing skill scripts.
- Project not started.
