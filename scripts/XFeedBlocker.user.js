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

/* Main Home Timeline Feed
   - Legacy RNW DOM: [aria-label="Timeline: ..."]
   - New x-web DOM: <section> inside <main> scoped to the Home page via
     pinned timeline tabs, "Manage timelines" button, or home composer textarea */
[aria-label="Timeline: Your Home Timeline"],
[aria-label="Timeline: Home timeline"],
main:has([data-pinned-timeline], button[aria-label="Manage timelines"], textarea[aria-label="What's happening?"]) section {
    display: none !important;
}

/* Home Feed Header Tab Bar ("For you" / "Following" + "Manage timelines")
   Scoped to the Home page so profile and search tab bars remain visible. */
main:has([data-pinned-timeline], button[aria-label="Manage timelines"]) header > div:has([role="tablist"]),
main:has([aria-label="Timeline: Your Home Timeline"], [aria-label="Timeline: Home timeline"]) [role="tablist"]:has([role="tab"]) {
    display: none !important;
}

/* ==========================================================================
   2. RIGHT SIDEBAR RECOMMENDATIONS & TRENDS
   Hide trending news, who to follow, and subscription promos in right sidebar
   while keeping the search box and search filters visible.
   ========================================================================== */

/* New x-web right sidebar (<aside>) */
aside section:not(:has(form[role="search"], input[type="radio"], [role="radio"])),
/* Legacy RNW right sidebar ([data-testid="sidebarColumn"]) */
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
   Hide trending feed & category tabs on Explore page while keeping search.
   ========================================================================== */

[aria-label="Timeline: Explore"],
[aria-label="Timeline: Trending now"],
main:has([href^="/explore/tabs/"]) section,
main:has([href^="/explore/tabs/"]) [role="tablist"] {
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
