sap.ui.define([
    "sap/ui/core/UIComponent",
    "cardproject/model/models"
], function (UIComponent, models) {
    "use strict";

    return UIComponent.extend("cardproject.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);

            // set device model
            this.setModel(models.createDeviceModel(), "device");

            // directly render App view instead of using router
            var sViewName = "cardproject.view.App";
            sap.ui.xmlview({
                viewName: sViewName
            }).placeAt("content");
        }
    });
});