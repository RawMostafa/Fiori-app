/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["fiorifruitsapp/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
