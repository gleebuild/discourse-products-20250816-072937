# discourse-products-20250816-071116

Admin UI skeleton for a Discourse "Products" page. This version **does not** create tables or save data — it's only the shell to verify the menu item and page render.

## Route
- Navigate to: `/admin/plugins/products`

## What you get
- Left sidebar under **Plugins**: a **Products** menu item
- A page with fields matching the mock (title, media area, specs table, details, publish button)

## Install
1. Copy this folder into `plugins/` of your Discourse directory (or add it via the `app.yml` plugins list).
2. Rebuild Discourse:
   ```bash
   ./launcher rebuild app
   ```
3. Visit `/admin/plugins/products`.

## Versioning
- Name & version include a UTC timestamp: `20250816-071116`

## Database
- **None in this version.** Future versions will introduce tables:
  - `products` — fields: id, title, cover_assets(json), details(json), created_at, updated_at
  - `product_specs` — fields: id, product_id, sku, price_cents, stock, created_at, updated_at
  - `product_assets` — fields: id, product_id, kind(enum: main, detail, video), url, sort_order, created_at
  (Subject to change)

