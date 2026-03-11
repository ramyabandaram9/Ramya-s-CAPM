sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"capmfioriapp/test/integration/pages/BooksSetList",
	"capmfioriapp/test/integration/pages/BooksSetObjectPage"
], function (JourneyRunner, BooksSetList, BooksSetObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('capmfioriapp') + '/test/flpSandbox.html#capmfioriapp-tile',
        pages: {
			onTheBooksSetList: BooksSetList,
			onTheBooksSetObjectPage: BooksSetObjectPage
        },
        async: true
    });

    return runner;
});

