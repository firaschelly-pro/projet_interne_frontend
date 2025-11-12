sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/odata/v4/ODataModel"
], function (UIComponent, ODataModel) {
    "use strict";

    return UIComponent.extend("projetinternefrontendf.projetinternefrontendf.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);
            this.getRouter().initialize();

            // Crée le modèle OData V4 si le manifest ne suffit pas
            var oModel = new sap.ui.model.odata.v4.ODataModel({
                serviceUrl: "/sap/opu/odata4/sap/zsb_purreq/srvd/sap/zsd_purreq/0001/",
                synchronizationMode: "None"
            });
            this.setModel(oModel);
        }
    });
});