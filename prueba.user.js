// ==UserScript==
// @name         Reglas de Puerto HTTP (192.168.100.1 y Google)
// @namespace    https://raw.githubusercontent.com/TU_USUARIO/TU_NOMBRE_REPO/main/
// @version      1.0.3
// @description  Redirige 192.168.100.1 a http://...:1010 y prueba Google con :1515
// @match        *://192.168.100.1/*
// @match        *://www.google.com/*
// @updateURL    https://raw.githubusercontent.com/TU_USUARIO/TU_NOMBRE_REPO/main/puerto-1010.user.js
// @downloadURL  https://raw.githubusercontent.com/TU_USUARIO/TU_NOMBRE_REPO/main/puerto-1010.user.js
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const rules = [
        { host: '192.168.100.1', protocol: 'http:', port: '1010' },
        { host: 'www.google.com', protocol: 'http:', port: '1515' }
    ];

    const url = new URL(window.location.href);
    const matchedRule = rules.find(r => r.host === url.hostname);
    if (!matchedRule) return;

    if (matchedRule.port === '1515' && url.href.includes(':1515')) return;

    const needsProtocol = url.protocol !== matchedRule.protocol;
    const needsPort = matchedRule.port === '1515'
        ? !url.href.includes(':1515')
        : url.port !== matchedRule.port;

    if (needsProtocol || needsPort) {
        if (matchedRule.port === '1515') {
            const pathAndQuery = `${url.pathname}${url.search}${url.hash}`;
            const targetUrl = `${matchedRule.protocol}//${url.hostname}:${matchedRule.port}${pathAndQuery}`;
            window.location.replace(targetUrl);
        } else {
            url.protocol = matchedRule.protocol;
            url.port = matchedRule.port;
            window.location.replace(url.toString());
        }
    }
})();
