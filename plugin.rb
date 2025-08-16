# frozen_string_literal: true

# name: discourse-products-20250816-072937 discourse-products-20250816-071116
# about: Admin UI skeleton for creating products (no persistence) — adds /admin/plugins/products
# version: 0.1.1-20250816-071116
# authors: GleeBuild + ChatGPT
# url: https://example.com/discourse-products-20250816-071116
# required_version: 3.0.0

enabled_site_setting :products_enabled

after_initialize do
  # No server-side code yet; UI-only skeleton.
end
