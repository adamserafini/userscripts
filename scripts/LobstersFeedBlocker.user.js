// ==UserScript==
// @name         LobstersFeedBlocker
// @description  Hides the Lobsters feed to prevent distraction
// @match        https://lobste.rs/*
// @grant        GM.addStyle
// ==/UserScript==

GM.addStyle(`
/*
 * Hide story feeds (home, recent, active, newest, tags, domains, user submissions)
 * and pagination links, while preserving search results (/search).
 */
#inside:not(:has(form.search-form)) > ol.stories.list,
#inside:not(:has(form.search-form)) > nav.morelink {
    display: none !important;
}

/*
 * Hide global recent comments feed (/comments), while preserving individual story
 * discussions (/s/...).
 */
#inside:not(:has(ol.stories)):not(:has(form.search-form)) > ol.comments {
    display: none !important;
}
`);
