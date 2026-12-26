# App structure

## Routes

Each route has a blank page in the scaffold.

| Route | Page file | Planned purpose |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Short intro page |
| `/s/[seller]` | `src/app/s/[seller]/page.tsx` | Product grid |
| `/s/[seller]/[code]` | `src/app/s/[seller]/[code]/page.tsx` | Product detail and zoom |
| `/seller/login` | `src/app/seller/login/page.tsx` | Seller sign in |
| `/seller/upload` | `src/app/seller/upload/page.tsx` | Add and edit stock |

## Folders

- `src/app/` holds the App Router pages.
- `src/components/Gallery.tsx` renders swipeable photo previews and opens zoom. Each photo takes separate preview and full-size URLs, alt text, and intrinsic dimensions.
- `src/components/ZoomViewer.tsx` shows the selected full-size photo in a plum dialog with angle navigation and touch zoom.
- ProductGrid, ProductCard, and WhatsAppButton are planned for `src/components/`.
- `src/lib/types.ts` defines Seller, Product, and Photo. The Supabase client, image helpers, and Hinglish copy (`copy.ts`) are planned for `src/lib/`.
- `src/data/sample.ts` exports eight fictional products for use until the database exists.
- `supabase/migrations/` is reserved for schema and access rules.
- `supabase/migrations/.gitkeep` keeps the empty migrations folder in Git.

## Data

- `sellers` fields are id, owner_id, slug, shop_name, and whatsapp.
- `products` fields are id, seller_id, code, name, category, weight_g, purity, huid, available, and created_at.
- `photos` fields are id, product_id, path, width, height, and sort.

Anyone can read. A seller can write only their own rows and files.
