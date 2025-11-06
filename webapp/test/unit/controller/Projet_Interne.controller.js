/*global QUnit*/

sap.ui.define([
	"projetinternefrontendf/projetinternefrontendf/controller/Projet_Interne.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Projet_Interne Controller");

	QUnit.test("I should test the Projet_Interne controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
