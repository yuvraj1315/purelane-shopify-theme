# Finishing the 2 bundle products after CSV import

`products.csv` creates the two bundle products (`Kitchen Essentials Combo`,
`Starter Bundle`) as normal product shells — title, price, compare-at
price, tags. **Bundle components cannot be set via CSV import** — that's
configured through Shopify's native Bundles feature UI (or the Admin
GraphQL API's bundle mutations), not a CSV column. Documented here rather
than pretending the CSV alone wires this up.

## Steps (Admin UI)

1. Install the free **Shopify Bundles** app if not already active (Shopify
   Admin → Apps → search "Bundles" → Shopify's own app).
2. Open **Kitchen Essentials Combo** → in the product's Variants section,
   use "Add bundle" / the Bundles app panel to add:
   - Coconut & Lime Dish Wash Gel
   - Kitchen Degreaser Spray, Orange Zest
   - Foaming Hand Wash, Soap Nut & Aloe
3. Open **Starter Bundle — Any 2 Cleaning Essentials** and add:
   - Toilet Bowl Cleaner, Tea Tree
   - Tap & Faucet Limescale Remover
4. Once components are added, Shopify automatically switches the bundle
   product's availability to reflect component stock — no manual
   inventory tracking is needed on the bundle product itself (this is why
   `products.csv` left inventory tracking blank on both bundle rows).

## Then, in the theme editor

Create one `combo_bundle` metaobject entry ("Kitchen essentials") and one
`bundle_tier` metaobject entry ("Starter") — see `METAOBJECTS.md` for the
exact fields — each with its `linked_product` field pointing at the
matching bundle product above.
