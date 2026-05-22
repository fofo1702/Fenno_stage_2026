/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["proper/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
