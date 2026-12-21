// ==UserScript==
// @name        RedditFeedBlocker
// @description Block Reddit Home, Subreddit, Popular, and Explore Feeds
// @match       https://www.reddit.com/*
// @match       https://reddit.com/*
// @grant       GM.addStyle
// ==/UserScript==

GM.addStyle(`
/* Hide main feeds (home, subreddits, popular, explore, custom feeds)
   while preserving user profile pages (pagetype^="profile"). */
shreddit-app:not([pagetype^="profile"]) shreddit-feed,
/* Hide pinned community highlights carousel on subreddits. */
community-highlight-carousel,
/* Hide masthead/trending carousels while preserving post pages. */
shreddit-app:not([pagetype="post_detail"]) shreddit-gallery-carousel {
    display: none !important;
}
`);