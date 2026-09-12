# Kira — Premium Indian Fashion Commerce Demo

## Goal
Build a complete, client-ready fashion commerce demo for **Kira**: an original, editorial Indian fashion house inspired by the depth and polish of leading D2C brands, without copying Suta’s identity, copy, imagery, or proprietary assets.

The first release will be a realistic interactive demo. Shopping, discovery, account, checkout, tracking, and admin journeys will work with shared sample data and browser-persisted state; payments, customer authentication, fulfilment, and a live commerce database will remain simulated.

## Visual system and original assets
- Establish Kira’s identity with the supplied warm ivory, charcoal, oxblood, and white palette; Playfair Display for editorial display type and Manrope for interface/body text.
- Create semantic design tokens for colour, typography, spacing, borders, motion, focus, and image ratios, including an accessible dark-mode-compatible foundation without presenting a dark luxury theme.
- Generate a cohesive original campaign and catalogue photography set: full-length looks, detail crops, fabric close-ups, lifestyle/editorial scenes, category imagery, artisan/story imagery, journal covers, and social tiles.
- Use restrained 150–400 ms transitions, image crossfades, subtle 1.03 zoom, reduced-motion support, minimal borders, near-square corners, and no decorative gradients or heavy shadows.
- Build mobile-first at 360px, then intentionally compose tablet and 1440px desktop layouts.

## Shared commerce foundation
- Create one typed source of truth for products, variants, images, categories, collections, reviews, journal posts, stores, coupons, orders, addresses, loyalty, and site navigation.
- Build reusable site pieces: announcement carousel, sticky/transparent header, desktop mega menus, mobile navigation, footer, breadcrumbs, product cards/grids/carousels, gallery, filters, sort, search, quick view, wishlist, cart drawer, forms, accordions, toast messages, loading skeletons, and polished empty/error states.
- Add a browser-persisted demo store for cart, wishlist, recently viewed products, comparison, profile, addresses, orders, coupon state, gift options, and checkout progress.
- Keep low-stock, sale, discount, delivery, and availability claims tied to the sample product data rather than fabricated at render time.

## Storefront and discovery
- Build the homepage in the requested editorial rhythm: announcement, navigation, immersive campaign hero, category links, new arrivals, alternating collection story, bestsellers, occasions, craft story, fabrics, social proof, reviews, newsletter, and footer.
- Build collection index and dedicated collection routes for Sarees, Blouses, Women, Accessories, New Arrivals, and Bestsellers, using a responsive 4/3/2-column grid.
- Add desktop filter sidebar, mobile filter drawer and sticky filter/sort controls, colour swatches, price ranges, availability/rating filters, result count, sorting, and view-density controls.
- Build an accessible search overlay with recent searches, popular searches, category and collection suggestions, instant product results, keyboard control, and a polished no-results state.
- Add quick add, variant selection, quick view, wishlist, comparison where useful, recently viewed items, and recommendation carousels.

## Product, cart, and checkout journeys
- Build dynamic product pages with a vertical desktop gallery, swipeable mobile gallery, zoom/fullscreen view, product video slot, ratings, price/MRP/discount, variants, stock state, pincode/delivery UI, trust details, and sticky mobile purchase bar.
- Add saree services—pre-draped, fall and edging, petticoat, gift wrapping, and gift box—with live total updates.
- Add product accordions, reviews with customer photos, recommendations, frequently bought together, complete-the-look, and structured product information.
- Build responsive cart drawer and cart page with quantity controls, removal, coupon validation, shipping-progress messaging, totals, recommendations, and trust assurances.
- Build a distraction-free four-step checkout demo for contact, delivery, payment selection, and confirmation, with validation, order summary, and polished payment/order failure states. No live payment will be submitted.

## Customer, editorial, and service pages
- Build login, registration, forgotten-password, and OTP interface states plus an account area for overview, orders, tracking, wishlist, addresses, profile, saved payments, loyalty, and logout simulation.
- Build wishlist, track-order timeline, stores search, contact, FAQ, shipping, returns, privacy, and terms pages.
- Build an image-led About page covering story, philosophy, artisans, materials, sustainability, and team.
- Build Journal index and dynamic article pages with categories, editorial cards, article metadata, and related reading.
- Include newsletter, social sharing, WhatsApp support entry, gift-card and gifting UI, availability notification, and accessible feedback for every action.

## Admin demo
- Build a clearly separated demo admin experience with overview metrics, sales visualisations, recent orders, top products, inventory alerts, and navigation for products, orders, customers, coupons, collections, journal, and review moderation.
- Provide interactive create/edit/duplicate/delete, status, search/filter, and bulk-upload interface states backed by the same shared sample data. These actions remain local demo operations.

## Routes and navigation
Create real typed routes for all requested public URLs and account subsections, plus the admin demo. Dynamic URLs will use TanStack’s file-based `$slug` convention while rendering the requested public paths such as `/products/moonlit-garden` and `/journal/the-language-of-mul`.

Every navigation target will exist when linked; shared chrome will live in the root layout, and every major page will be independently addressable rather than a hash section.

## SEO, accessibility, and performance
- Add unique title, description, Open Graph, Twitter card, canonical URL, and semantic H1 structure to every content route.
- Add Organization, Product, Breadcrumb, Review, FAQ, and Article JSON-LD where relevant, generated from the shared data.
- Use descriptive alt text, visible focus states, keyboard-accessible menus/dialogs/carousels, labelled forms, touch-friendly controls, proper landmarks, and reduced-motion behaviour.
- Use bundled responsive imagery, lazy loading below the fold, stable image aspect ratios, route code splitting, compact interaction logic, and skeleton states.
- Verify desktop and 360px mobile presentation and core flows: navigation, search, filters, product options, cart, checkout, wishlist, account, tracking, and admin interactions.

## Technical approach
- Preserve the project’s supported **TanStack Start + React + TypeScript + Tailwind CSS v4** architecture rather than replacing it with Next.js.
- Use the existing accessible UI primitives, carousel tooling, form validation, icons, query infrastructure, and route-level metadata support.
- Keep this demo frontend-only: no Lovable Cloud, live authentication, database migrations, storage, or payment provider setup in this phase.
- Structure the typed sample model so a later production phase can replace the browser persistence with Lovable Cloud and connect Razorpay or another payment provider without redesigning the storefront.

## Acceptance checks
- All requested customer-facing pages and admin views are reachable and visually consistent.
- Cart, wishlist, recently viewed, product customisation, coupon, search, filters, checkout steps, account forms, tracking, and admin demo interactions work and survive refresh where appropriate.
- No Suta logos, wording, images, illustrations, or exact visual identity are used.
- The homepage and primary commerce flows are verified at 1440px and 360px with no overlapping, clipped, or unusable controls.
- Route metadata, structured data, empty/error/loading states, keyboard operation, and reduced motion are checked before completion.
