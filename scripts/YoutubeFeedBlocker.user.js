// ==UserScript==
// @name         YoutubeFeedBlocker
// @description  Hides YouTube home feed, recommended videos, and Shorts to prevent distraction on desktop and mobile
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @match        https://youtube.com/*
// @grant        GM.addStyle
// ==/UserScript==

GM.addStyle(`
/* ==========================================================================
   1. DESKTOP YOUTUBE (www.youtube.com)
   ========================================================================== */

/* Desktop Home Page Feed */
ytd-browse[page-subtype="home"] #primary,
ytd-browse[page-subtype="home"] ytd-rich-grid-renderer,
ytd-browse[page-subtype="home"] #contents {
    display: none !important;
}

/* Desktop Watch Page Recommendations (Sidebar & Related Feed) */
#secondary #related,
ytd-watch-next-feed-results-renderer {
    display: none !important;
}

/* Desktop Video Endscreen Recommendations & Overlays */
.html5-endscreen,
.ytp-ce-element,
.ytp-cards-teaser {
    display: none !important;
}

/* Desktop Shorts Shelves, Sidebar Links & Shorts Player */
ytd-rich-shelf-renderer,
ytd-reel-shelf-renderer,
ytd-guide-entry-renderer:has(a[href*="/shorts"]),
ytd-mini-guide-entry-renderer:has(a[href*="/shorts"]),
ytd-guide-entry-renderer:has(a[title="Shorts"]),
ytd-shorts {
    display: none !important;
}

/* ==========================================================================
   2. MOBILE YOUTUBE WEB (m.youtube.com)
   ========================================================================== */

/* Mobile Home Page Feed */
ytm-app:has(.pivot-w2w[aria-selected="true"]) ytm-browse,
ytm-app:has(.pivot-w2w[aria-selected="true"]) ytm-rich-grid-renderer,
ytm-app:has(.pivot-w2w[aria-selected="true"]) ytm-single-column-browse-results-renderer {
    display: none !important;
}

/* Mobile Watch Page Recommendations */
ytm-item-section-renderer[section-identifier="related-items"],
ytm-watch ytm-video-with-context-renderer,
ytm-watch ytm-compact-video-renderer {
    display: none !important;
}

/* Mobile Shorts (Pivot Bar Tab, Reels & Lockups) */
ytm-pivot-bar-item-renderer:has(.pivot-shorts),
ytm-pivot-bar-item-renderer:has(a[href*="/shorts"]),
ytm-reel-shelf-renderer,
ytm-shorts-lockup-view-model,
ytm-shorts-overview-renderer,
ytm-shorts {
    display: none !important;
}
`);