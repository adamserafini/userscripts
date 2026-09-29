// ==UserScript==
// @name         LinkedinFeedBlocker
// @description  Hides the LinkedIn feed to prevent distraction
// @match        https://www.linkedin.com/*
// @match        https://linkedin.com/*
// @grant        GM.addStyle
// ==/UserScript==

GM.addStyle(`
/* 
 * LinkedIn is an SPA, so styles injected persist across client-side navigation (e.g. My Network, Jobs).
 * To prevent hiding content on other tabs, we scope the rule using :has() so it only targets
 * the center column when it contains feed posts or the post creation box.
 * 
 * Desktop: main > div (wrapper) > div (grid) > *:nth-child(2) (center column) > div (inner wrapper)
 * We keep the "Start a post" box visible on desktop and hide the feed items.
 * Mobile: main section.feeds
 */
main:has([data-sdui-screen*="feed"], #shareboxProfilePictureComponentRef, [id*="FeedType_"]) > div:first-child > div:first-child > *:nth-child(2) > div:first-child > *:not(:first-child),
[id*="FeedType_MAIN_FEED"],
main section.feeds {
    display: none !important;
}
`);