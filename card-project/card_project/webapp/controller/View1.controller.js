sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/integration/widgets/Card"
], function (Controller, Card) {
  "use strict";

  return Controller.extend("cardproject.controller.View1", {
    onInit: function () {
      var oCard = this.byId("card");
      oCard.setManifest(sap.ui.require.toUrl("cardproject/cards/first.json"));
    }
  });
});