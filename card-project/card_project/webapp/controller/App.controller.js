sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("cardproject.controller.App", {

        onNavigateToView1: function () {
            this.byId("app").to("View1"); // navigate to View1 page
        },

        onNavigateToView2: function () {
            this.byId("app").to("View2"); // navigate to View2 page (if exists)
        }

    });
});