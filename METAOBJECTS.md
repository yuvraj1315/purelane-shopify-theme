# Metaobject definitions required (Shopify Admin configuration)

These three metaobject *definitions* must be created in Shopify Admin
(Settings > Custom data > Metaobjects, or via the Admin API/CLI) before
the Reviews Rail, Best-selling Combos, and Bundle tiers sections can be
populated. They are store data-model configuration, not theme files —
Liquid can only *consume* metaobject entries (via a block's `metaobject`
reference setting), it cannot define the type itself. Documented here
rather than silently assumed, per the brief's instruction to explain
anything that can't be represented natively as a theme file.

## `review`
Powers the Reviews Rail. Replaces the prototype's hardcoded review cards.

| Field | Type | Notes |
|---|---|---|
| `title` | Single line text | Short headline, e.g. "Cuts through grease instantly!" — optional, shown above the quote when present |
| `author` | Single line text | Required |
| `quote` | Multi-line text | Required — the review body |
| `rating` | Rating (1–5) | Required |
| `product` | Product reference | Optional — links the review to the product (and, transitively, the category via that product's collections) it's about |
| `verified` | Boolean | Optional — shows a "Verified buyer" indicator on the card when true. Deliberately not inferred from order data at render time — Liquid has no access to a reviewer's purchase history, so this stays a merchant-set flag populated from whatever review app/import verified it, not something the theme computes. |

## `feature_badge`
Reusable icon+label chips for product benefits ("Plant-based", "Safe for
kids & pets", "Zero sulphates"). Referenced by the product metafield
`custom.feature_labels` (list.metaobject_reference) — see METAFIELDS.md.
One small set of entries gets reused across many products rather than
re-typing icon+label per product.

| Field | Type | Notes |
|---|---|---|
| `label` | Single line text | e.g. "Safe for kids & pets" |
| `icon` | Single line text, validated choice list | Must match a key in `snippets/icon-svg.liquid`: `plant`, `shield`, `zero`, `checkmark`, `recycle`, `truck` |

## `combo_bundle`
Powers Best-selling Combos.

| Field | Type | Notes |
|---|---|---|
| `title` | Single line text | Required, e.g. "Kitchen essentials" |
| `description` | Single line text | The authored supporting sentence only, e.g. "Everything for a sparkling kitchen, no need to pick separately." The "Includes: A, B & C." product list shown before it is **computed** from `component_products` in `combo-card.liquid`, never typed here — see the Best-selling Combos implementation notes. |
| `component_products` | List of product references | The products shown in the stacked-thumbnail row (also drives the computed "Includes:" list and the computed product count). Each item's small caption ("Cuts grease instantly") is read from *that product's own* `custom.tagline` metafield — not stored here — so a caption is authored once per product and reused everywhere that product appears, not re-typed per combo. |
| `linked_product` | Product reference | The real, purchasable product (a native Shopify Bundle) this card sells — price/compare-at/savings are read from here, never typed manually |
| `badge_label` | Single line text | Optional popularity flag, e.g. "Most popular", "Best value" |
| `savings_override_text` | Single line text | Optional. When set, replaces the computed "You save ₹X" badge text with custom copy, e.g. "Biggest saving" — for the one card a merchant wants to message differently. The underlying number is still always real; this only changes the *label*, never fabricates a figure. |
| `cta_label` | Single line text | Default "Shop bundle". The link itself is always `linked_product.url` — never a typed URL — so this only controls the button's text. |
| `featured` | Boolean | Featured/hero treatment — bolder border/shadow and a primary (filled) button instead of the ghost outline used by other cards. |

## `bundle_tier`
Powers the Bundle tier cards. Per the resolved architecture decision, each
tier links to a real fixed-composition Bundle product rather than an open
pick-N configurator (see the earlier decision log for the reasoning).

| Field | Type | Notes |
|---|---|---|
| `title` | Single line text | e.g. "Most popular" |
| `description` | Single line text | Short supporting sentence shown under the title, e.g. "Our most-picked mix of everyday essentials." |
| `product_count_label` | Single line text | e.g. "Any 3 products" — descriptive copy, not a functional picker |
| `bullets` | List of single line text | Feature bullets |
| `component_products` | List of product references | The products shown in the card's stacked-thumbnail row. Same relationship to `linked_product` as `combo_bundle.component_products`: this is what the tier visually *contains*, `linked_product` is what actually gets purchased — they're intentionally two fields so the visual can list real components without requiring the Shopify Bundles app to expose its private composition data to Liquid. |
| `linked_product` | Product reference | The real fixed Bundle product this tier sells — price/compare-at/savings and the CTA link are always read from here, never typed |
| `badge_label` | Single line text | Optional, e.g. "Most popular" |
| `cta_label` | Single line text | Default "View bundle" |
| `featured` | Boolean | Featured/hero treatment — bolder border/shadow and a primary (filled) button instead of the ghost outline used by other tiers |

**Deliberately no "savings" field on either `combo_bundle` or `bundle_tier`.**
Savings ("Save ₹249") are always computed at render time from
`linked_product`'s real price vs. compare-at price via
`snippets/purelane-price.liquid` — never stored as a separate number.
Storing it separately would let it silently drift from the product's
actual price, recreating the hand-typed-discount problem identified in
the original prototype audit.

## How sections reference these

Each of the three sections (`reviews-rail.liquid`, `combos-rail.liquid`,
`bundle-tiers.liquid`) exposes a repeatable block whose only setting is a
`metaobject` reference of the matching type. The section reads the
referenced entry's fields and passes them as plain values into
`review-card.liquid` / `combo-card.liquid` / `bundle-card.liquid` — those
snippets never read metaobject fields directly, so a future field rename
only requires a one-line change in the section, not in the shared
snippet.
