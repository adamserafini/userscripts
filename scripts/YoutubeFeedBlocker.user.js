// ==UserScript==
// @name         YoutubeFeedBlocker
// @description  Hides the YouTube home feed, recommended videos, and Shorts to prevent distraction
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @grant        GM.addStyle
// ==/UserScript==

GM.addStyle(`
/* --- Desktop YouTube (www.youtube.com) --- */

/* Hide Home Page Feed */
ytd-browse[page-subtype="home"] #primary,
ytd-browse[page-subtype="home"] ytd-rich-grid-renderer {
    display: none !important;
}

/* Hide Watch Page Recommendations (Sidebar & Related Feed) */
#secondary #related,
ytd-watch-next-feed-results-renderer {
    display: none !important;
}

/* Hide Video Endscreen Recommendations & Overlays */
.html5-endscreen,
.ytp-ce-element,
.ytp-cards-teaser {
    display: none !important;
}

/* Hide Shorts Shelves & Navigation Links */
ytd-rich-shelf-renderer,
ytd-reel-shelf-renderer,
ytd-guide-entry-renderer:has(a[href*="/shorts"]),
ytd-mini-guide-entry-renderer:has(a[href*="/shorts"]),
ytd-guide-entry-renderer:has(a[title="Shorts"]) {
    display: none !important;
}

/* Hide Shorts Page Content */
ytd-shorts {
    display: none !important;
}

/* --- Mobile YouTube (m.youtube.com) --- */

/* Hide Mobile Home Feed */
ytm-browse[page-subtype="home"] ytm-single-column-browse-results-renderer,
ytm-browse[page-subtype="home"] .tab-content {
    display: none !important;
}

/* Hide Mobile Watch Page Recommendations */
ytm-watch #related,
ytm-item-section-renderer[section-identifier="related-items"] {
    display: none !important;
}

/* Hide Mobile Shorts Shelves & Navigation */
ytm-reel-shelf-renderer,
ytm-pivot-bar-item-renderer:has(a[href*="/shorts"]) {
    display: none !important;
}
`);