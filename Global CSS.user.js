// ==UserScript==
// @name         Global CSS
// @version      0.1.0
// @description  Adds global css
// @namespace    https://github.com/KlingonDragon/user.js
// @author       KlingonDragon
// @match        https://*
// @require      https://cdn.jsdelivr.net/gh/klingondragon/simple-dom/index.min.js
// @run-at       document-start
// ==/UserScript==

//#region Utilities/Types
/// <reference path="./GM.d.ts" />
/// <reference path="./simple-dom.d.ts" />
const { _css } = simpleDOM;
//#endregion
_css(`
:root {
    color-scheme: light dark!important;
}
*, *::before, *::after {
    animation-duration: 0.01ms!important;
    animation-iteration-count: 1!important;
    transition-duration: 0.01ms!important;
    scroll-behaviour: auto!important;
    text-transform: none;
    letter-spacing: normal;
}
a {
    color: inherit;
    &:not(:focus-visible) {
        &:link {
            text-decoration-color: #0000FF80!important;
            outline-color: #0000FF80!important;
        }
        &:visited {
            text-decoration-color: #FF00FF80!important;
            outline-color: #FF00FF80!important;
        }
        &:not(:has(*)) {
            text-decoration-line: underline!important;
            text-decoration-thickness: 2px!important;
        }
        &:has(*) {
            outline-width: 2px!important;
            outline-style: solid!important;
            outline-offset: 1px!important
        }
    }
}
:focus-visible {
    outline: 2px solid #FF000080!important;
    outline-offset: 1px!important
}
`);