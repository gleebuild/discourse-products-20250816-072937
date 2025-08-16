import { withPluginApi } from "discourse/lib/plugin-api";

export default {
  name: "products-admin-route",
  initialize() {
    withPluginApi("1.0.0", (api) => {
      try {
        if (api.addAdminRoute && typeof api.addAdminRoute === "function") {
          api.addAdminRoute("products.title", "products");
        } else if (api.addAdminSidebarLink && typeof api.addAdminSidebarLink === "function") {
          // Fallback: add a sidebar link under Plugins; route is accessible by URL.
          api.addAdminSidebarLink({
            route: "adminPlugins.products",
            label: "products.title",
          });
        }
      } catch (e) {
        // Never block boot
        /* eslint no-console: 0 */
        console.warn("Products plugin: failed to register admin route", e);
      }
    });
  },
};
