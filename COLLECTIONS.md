# Collections to create (Shopify Admin configuration)

Shopify has **no native bulk-CSV import for collections** the way it does
for products — collections are created individually in Admin (Products >
Collections > Create collection) or via the Admin API. Listed here as a
setup checklist rather than a fake importable file.

| Collection | Type | Rule / contents |
|---|---|---|
| Kitchen | Smart | Product type is one of: `Dish Wash`, `Kitchen Degreaser` |
| Bathroom | Smart | Product type is one of: `Toilet Cleaner`, `Tile & Grout Cleaner` |
| Laundry | Smart | Product type is one of: `Laundry Detergent`, `Fabric Softener` |
| Floor Care | Smart | Product type is `Floor Cleaner` |
| Hand Care | Smart | Product type is `Hand Wash` |
| Hard-Water Cleaning | Smart | Product type is `Limescale Remover` |
| Bestsellers | Smart | Tagged with `bestseller` |
| Bundles | Smart | Product type is `Bundle` |

`main-product-grid.liquid` (built when the Shop section is implemented)
takes a **collection picker** setting — point it at whichever of these
the merchant wants featured on the homepage; Bestsellers is the sensible
default.
