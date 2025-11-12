sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("projetinternefrontendf.projetinternefrontendf.controller.Main", {

        onInit: function () {
            // Le modèle OData est déjà chargé via manifest.json
            // Assurez-vous que useBatch=false dans manifest.json si problème avec $batch
        },

    
        onHeaderSelect: function (oEvent) {
            var sPurchaseReq = oEvent.getSource().getBindingContext().getProperty("PurchaseRequisition");
            var oItemTable = this.byId("itemTable");
            var oBinding = oItemTable.getBinding("items");

            if (oBinding) {
                var aFilters = [
                    new Filter("PurchaseRequisition", FilterOperator.EQ, sPurchaseReq)
                ];
                oBinding.filter(aFilters);
            }
        },

        /** ✅ Recherche globale sur les entêtes */
        onSearch: function (oEvent) {
            var sQuery = oEvent.getParameter("newValue");
            var oBinding = this.byId("headerTable").getBinding("items");

            var aFilters = [];
            if (sQuery) {
                aFilters.push(new Filter({
                    filters: [
                        new Filter("DocumentType", FilterOperator.Contains, sQuery),
                        new Filter("PurchaseRequisition", FilterOperator.Contains, sQuery),
                        new Filter("PurReqnDescription", FilterOperator.Contains, sQuery),
                        new Filter("LastChangeDateTime", FilterOperator.Contains, sQuery)
                    ],
                    and: false // OR logique
                }));
            }

            oBinding.filter(aFilters);
        }
    });
});