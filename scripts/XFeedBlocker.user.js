// ==UserScript==
// @name         XFeedBlocker
// @description  Hides the X (Twitter) feed, trending, and sidebar recommendations to prevent distraction
// @match        https://x.com/*
// @match        https://www.x.com/*
// @match        https://twitter.com/*
// @match        https://www.twitter.com/*
// @grant        GM.addStyle
// ==/UserScript==

GM.addStyle(`
/* ==========================================================================
   1. HOME FEED TIMELINE & TABS
   Keep the compose box ("What is happening?!") visible, but hide the feed & tab bar.
   ========================================================================== */

/* Main Home Timeline Feed */
[aria-label="Timeline: Your Home Timeline"],
[aria-label="Timeline: Home timeline"] {
    display: none !important;
}

/* Home Feed Header Tab Bar ("For you" / "Following") */
main [role="tablist"]:has([role="tab"]) {
    display: none !important;
}

/* ==========================================================================
   2. RIGHT SIDEBAR RECOMMENDATIONS & TRENDS
   Hide trending news, who to follow, and subscription promos in right sidebar.
   ========================================================================== */

/* Trends, Who to follow, and Promos in sidebar */
[data-testid="sidebarColumn"] section:not(:has([data-testid="SearchBox"])),
[data-testid="sidebarColumn"] [aria-label*="Who to follow"],
[data-testid="sidebarColumn"] [aria-label*="What’s happening"],
[data-testid="sidebarColumn"] [aria-label*="What's happening"],
[data-testid="sidebarColumn"] [aria-label*="Trending"],
[data-testid="sidebarColumn"] [aria-label*="Subscribe to Premium"],
[data-testid="sidebarColumn"] [aria-label*="Get Verified"] {
    display: none !important;
}

/* ==========================================================================
   3. EXPLORE / TRENDING FEED
   Hide trending feed on Explore page while keeping search functionality.
   ========================================================================== */

[aria-label="Timeline: Explore"],
[aria-label="Timeline: Trending now"] {
    display: none !important;
}

/* ==========================================================================
   4. TWEET THREAD RECOMMENDED POSTS ("Discover More")
   Hide algorithmic feeds beneath individual post/thread pages.
   ========================================================================== */

[aria-label*="More Tweets"],
[aria-label*="Discover more"] {
    display: none !important;
}
`);
