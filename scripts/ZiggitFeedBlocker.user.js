// ==UserScript==
// @name         ZiggitFeedBlocker
// @description  Hides the Ziggit feed to prevent distraction
// @match        https://ziggit.dev/*
// @match        https://www.ziggit.dev/*
// @grant        GM.addStyle
// ==/UserScript==

GM.addStyle(`
/*
 * Hide main topic feeds (home, latest, hot, categories, category feeds, tag feeds),
 * and suggested/related topics at the bottom of posts, while preserving search
 * results (/search), docs (/docs), and individual topic discussions (/t/...).
 */
.list-container,
.topic-list,
.category-list,
.categories-and-latest,
.show-more.has-topics,
#suggested-topics,
.suggested-topics-wrapper,
.more-topics__container,
.related-topics {
    display: none !important;
}
`);
