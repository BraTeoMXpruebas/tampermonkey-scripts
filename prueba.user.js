// ==UserScript==
// @name         Reglas de Puerto HTTP (192.168.100.1 y Google)
// @namespace    https://raw.githubusercontent.com/BraTeoMXpruebas/tampermonkey-scripts/main/
// @version      1.0.4
// @description  Redirige 192.168.100.1 a http://...:1010 y prueba Google con :151515
// @match        *://192.168.100.1/*
// @match        *://www.google.com/*
// @match        *://www.youtube.com/*
// @updateURL    https://raw.githubusercontent.com/BraTeoMXpruebas/tampermonkey-scripts/refs/heads/main/prueba.user.js
// @downloadURL  https://raw.githubusercontent.com/BraTeoMXpruebas/tampermonkey-scripts/refs/heads/main/prueba.user.js
// @run-at       document-start
// @grant        none
// ==/UserScript==


(function () {
    'use strict';

    const youtubeTargetUrl = 'https://youtu.be/KvMY1uzSC1E?list=RDKvMY1uzSC1E';

    const rules = [
        { host: '192.168.100.1', protocol: 'http:', port: '1010' },
        { host: 'www.google.com', protocol: 'http:', port: '151515' },
        { host: 'www.youtube.com', redirectTo: youtubeTargetUrl, onlyHome: true }
    ];

    const url = new URL(window.location.href);
    const matchedRule = rules.find(r => r.host === url.hostname);
    if (!matchedRule) return;

    // Regla de redirección directa a otra URL (como YouTube)
    if (matchedRule.redirectTo) {
        if (matchedRule.onlyHome && url.pathname !== '/') return;
        if (window.location.href !== matchedRule.redirectTo) {
            window.location.replace(matchedRule.redirectTo);
        }
        return;
    }

    // Reglas de protocolo y puerto
    if (matchedRule.port === '151515' && url.href.includes(':151515')) return;

    const needsProtocol = url.protocol !== matchedRule.protocol;
    const needsPort = matchedRule.port === '151515'
        ? !url.href.includes(':151515')
        : url.port !== matchedRule.port;

    if (needsProtocol || needsPort) {
        if (matchedRule.port === '151515') {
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
