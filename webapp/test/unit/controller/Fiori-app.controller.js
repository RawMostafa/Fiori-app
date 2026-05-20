/*global QUnit*/

sap.ui.define([
	"fiorifruitsapp/controller/Fiori-app.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Fiori-app Controller");

	QUnit.test("I should test the Fiori-app controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
