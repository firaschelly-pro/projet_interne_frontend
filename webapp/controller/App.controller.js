sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("projetinternefrontendf.projetinternefrontendf.controller.App", {
        onInit: function () {
            this.oRouter = this.getOwnerComponent().getRouter();
        }
    });
});