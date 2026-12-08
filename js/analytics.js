// Google Analytics 4 (measurement ID G-TDL1T6ZXCE), installed directly with
// gtag.js so visits are recorded without any setup inside Tag Manager.
// IMPORTANT: do not also add a "Google tag" for G-TDL1T6ZXCE in the GTM
// container (GTM-PN5LSQ4B), or every page view will be counted twice.
(function () {
    var id = 'G-TDL1T6ZXCE';
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(s);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
})();
