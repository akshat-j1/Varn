# App structure

## Routes

| Route | Page file | Purpose |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Short Hinglish intro page with CTAs to sample catalogue and styleguide |
| `/styleguide` | `src/app/styleguide/page.tsx` | Velvet jewellery tray design system preview (tokens, fonts, buttons, badges) |
| `/s/[seller]` | `src/app/s/[seller]/page.tsx` | Seller product grid with category filter and share button |
| `/s/[seller]/[code]` | `src/app/s/[seller]/[code]/page.tsx` | Product detail with tilt photo frame, swipe gallery, zoom viewer, facts, and WhatsApp button |
| `/seller/login` | `src/app/seller/login/page.tsx` | Seller sign-in placeholder (Phase 3) |
| `/seller/upload` | `src/app/seller/upload/page.tsx` | Stock upload placeholder (Phase 3) |

## Folders

- `src/app/` holds the App Router pages, `layout.tsx`, `globals.css`, and `not-found.tsx`.
- `src/components/SiteHeader.tsx` renders the sticky maroon header with optional back button.
- `src/components/MotionProvider.tsx` wraps the app with `<MotionConfig reducedMotion="user">`.
- `src/components/ProductGrid.tsx` renders category filter chips, share button, empty state, and responsive product grid.
- `src/components/ProductCard.tsx` renders each velvet-tray card with `motion` `layoutId` photo anchor and 44px+ touch target.
- `src/components/TiltPhotoFrame.tsx` adds subtle drag tilt and dynamic shadow around the detail gallery without any photo overlay.
- `src/components/Gallery.tsx` renders swipeable photo previews, angle thumbnails, and opens the zoom viewer.
- `src/components/ZoomViewer.tsx` shows the selected full-size photo in a plum dialog with angle navigation, pinch/double-tap zoom, and reset control.
- `src/components/WhatsAppButton.tsx` builds a `wa.me` enquiry link with sanitized seller number, item code, and current page URL.
- `src/lib/types.ts` defines `Seller`, `Product`, and `Photo`.
- `src/lib/copy.ts` holds all UI copy in polite, simple Hinglish.
- `src/data/sample.ts` exports `sampleSeller`, `sampleProducts` (8 items), `samplePhotos`, and lookup helpers.
- `public/sample/` contains placeholder SVG previews and HD variants (3 angles per sample product).
- `supabase/migrations/` is reserved for schema and access rules (Phase 3).

## Data

- `sellers`: `id`, `owner_id`, `slug`, `shop_name`, `whatsapp`.
- `products`: `id`, `seller_id`, `code`, `name`, `category`, `weight_g`, `purity`, `huid`, `available`, `created_at`.
- `photos`: `id`, `product_id`, `path`, `width`, `height`, `sort`.

Anyone can read. A seller can write only their own rows and files.
