import Controller from "@ember/controller";
import { computed } from "@ember/object";

export default Controller.extend({
  title: "",
  images: [1,2,3,4], // placeholders
  details: [1,2,3,4],
  specs: [{ name: "", price: "", stock: "" }],

  titleCount: computed("title", function () {
    return (this.title || "").length;
  }),

  actions: {
    addSpecRow() {
      this.specs.pushObject({ name: "", price: "", stock: "" });
    },
    publish() {
      bootbox.alert(I18n.t("products.toast_stub"));
    },
  },
});
