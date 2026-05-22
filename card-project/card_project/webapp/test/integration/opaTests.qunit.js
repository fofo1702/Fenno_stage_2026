/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["cardproject/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
