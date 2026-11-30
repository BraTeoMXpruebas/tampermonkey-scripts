// ==UserScript==
// @name         Forzar HTTP y Puerto :1010 (192.168.100.1)
// @namespace    https://raw.githubusercontent.com/BraTeoMXpruebas/tampermonkey-scripts/main/
// @version      1.0.0
// @description  Fuerza protocolo http y puerto :1010 para 192.168.100.1
// @match        *://192.168.100.1/*
// @updateURL    https://raw.githubusercontent.com/BraTeoMXpruebas/tampermonkey-scripts/refs/heads/main/prueba.user.js
// @downloadURL  https://raw.githubusercontent.com/BraTeoMXpruebas/tampermonkey-scripts/refs/heads/main/prueba.user.js
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const targetProtocol = 'http:';
    const targetPort = '1010';
    const url = new URL(window.location.href);

    if (url.protocol !== targetProtocol || url.port !== targetPort) {
        url.protocol = targetProtocol;
        url.port = targetPort;
        window.location.replace(url.toString());
    }
})();
