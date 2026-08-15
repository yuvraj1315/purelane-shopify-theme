# Product metafield definitions required (Shopify Admin configuration)

Like metaobject definitions, these are store data-model configuration —
created in Shopify Admin (Settings > Custom data > Products) or via the
Admin API — not theme files. Liquid can only read
`product.metafields.<namespace>.<key>`, it cannot define the field itself.

## `custom.tagline`
- **Type:** Single line text
- **Purpose:** Short marketing line shown on cards and the hero carousel
  ("Foam lifts grease, no scrubbing"). No native Shopify field covers a
  short promotional line distinct from the full product description.
- **Liquid access:** `product.metafields.custom.tagline.value`

## `custom.badge`
- **Type:** Single line text, with a **validation: choice list** —
  `Best seller`, `New`, `Top rated`, `Limited`
- **Purpose:** Corner merchandising badge on product cards.
- **Why a metafield and not a tag:** tags are free-text and used for
  filtering/collections (see `bestseller` tag below); a validated-choice
  metafield guarantees the theme only ever renders one of four known
  strings, instead of pattern-matching arbitrary tags into a label.
- **Liquid access:** `product.metafields.custom.badge.value`

## `custom.feature_labels`
- **Type:** List of metaobject references (`feature_badge`)
- **Purpose:** Icon+label benefit chips on the product card/PDP
  ("Plant-based", "Safe for kids & pets", "Zero sulphates").
- **Liquid access:** `product.metafields.custom.feature_labels.value`
  returns an array of `feature_badge` metaobjects; each entry exposes
  `.fields.label.value` and `.fields.icon.value`.

## `reviews.rating` / `reviews.rating_count`
- **Type:** Rating / Integer
- **Namespace:** `reviews` — **Shopify's own standard namespace**, not a
  custom one. Populated automatically by Shopify's Product Reviews app,
  or by any compatible third-party reviews app that writes to the same
  standard namespace.
- **Purpose:** Star rating + review count shown on product cards.
- **Liquid access:** `product.metafields.reviews.rating.value.rating`,
  `.value.scale_max`, and `product.metafields.reviews.rating_count.value`
  — exactly the pattern already used in `snippets/rating-stars.liquid`.

## What is intentionally NOT a metafield

- **Price / compare-at price** → native `variant.price` / `variant.compare_at_price`
- **Availability / inventory** → native `product.available`, `variant.inventory_quantity`
- **Category** (Kitchen, Bathroom, etc.) → **Collections**, not a metafield — see the Data Model doc, §1
- **"Bestseller" as a filter/collection rule** → a **tag** (`bestseller`), which the
  Bestsellers smart collection rule matches on. The `custom.badge` metafield
  is what controls the *displayed text* on the card, kept separate so the
  same tag can drive collection membership without forcing "Best seller"
  literally onto the badge (e.g. a product could be tagged `bestseller` for
  collection purposes while showing a `New` badge instead).
