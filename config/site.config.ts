/**
 * Single source of truth for Drunken Goddess Reflux Wiki.
 */
export const siteConfig = {
  // ------------------------------------------------------------------ subject
  /** Game (or subject) short name, used to build slugs and page titles. */
  name: 'Drunken Goddess Reflux',
  /** Site name shown in titles and the header. */
  fullName: 'Drunken Goddess Reflux Wiki',
  developer: 'WHO YOU',
  publisher: 'Alliance Arts',
  /** Canonical host WITHOUT protocol. The www / non-www decision lives here and
   *  every URL in the project derives from `url` below. */
  domain: 'drunkengoddessreflux.quest',
  url: 'https://drunkengoddessreflux.quest',
  /** Home title: `<Game> Wiki - <selling point 1>, <point 2> & <point 3>` */
  title: 'Drunken Goddess Reflux Wiki - Guides, Drinks & Endings',
  tagline: 'Guides, Drinks & Endings',
  /** Meta description: verb first, comma-separated coverage, one concrete detail. */
  description:
    'Drunken Goddess Reflux Wiki (PUKEY GODDESS SHOT TRICK) covers Russian roulette drinking tactics, Drunken Deception cards, all 11 endings, and Steam secrets.',
  /** VideoGame for games, SoftwareApplication for non-game trend keywords. */
  subjectType: 'VideoGame' as 'VideoGame' | 'SoftwareApplication',
  operatingSystem: 'PC',

  // -------------------------------------------------------------------- brand
  /** HSL triplet. Change per site so a portfolio does not share one visual fingerprint. */
  themeColor: '347 77% 50%',
  themeColorHex: '#e11d48',
  heroImage: '/images/media/official-785d87248d6e93a2.jpg',
  twitter: '@AllianceArtsJP',

  // ------------------------------------------------------------------ locales
  /** Multi-locale: English (primary). 100% 1:1 parity required. */
  locales: ['en'] as string[],
  defaultLocale: 'en',

  /** Search-console ownership tokens. Rendered as verification meta tags. */
  verification: {
    google: '37Qm5GH831WBciQFI1gty8XdDEZmao1s4kBJ9O5Q5Ts',
    bing: 'E6C81E97CBBB9942B131B98E079B5C1D',
  } as { google?: string; bing?: string },

  // --------------------------------------------------------------------- hubs
  /** 3–5 hubs. Each becomes a nav item, a home-page section, and a silo. */
  hubs: {
    guide: { label: 'Guides', href: '/guide', description: 'Russian roulette survival walkthroughs, mechanics, and bar exploration.' },
    drinks: { label: 'Drinks', href: '/drinks', description: 'Alcohol proof ratings, Spiritum mechanics, tricks, and drink tier lists.' },
    endings: { label: 'Endings', href: '/endings', description: 'Walkthroughs for all 11 endings—bad ends, Riveder Le Stelle, and Goddess Regained.' },
    codes: { label: 'Codes', href: '/codes', description: 'Secret unlocks, code clarification, 35 Steam achievements, and PC launch specs.' },
  } as Record<string, { label: string; href: string; description: string }>,

  // --------------------------------------------------------------------- home
  home: {
    quickLinks: ['guide', 'drinks', 'endings', 'codes'] as string[],
    heroCta: {
      primary: {
        href: '/guide/drunken-goddess-reflux-beginner-guide',
        icon: '🚀',
        label: 'Beginner Guide',
      },
      secondary: {
        href: '/drinks/drunken-goddess-reflux-drink-tier-list',
        icon: '🍸',
        label: 'Drink Tier List',
      },
    },
    featuredGuides: [
      { key: 'beginner', slug: 'drunken-goddess-reflux-beginner-guide' },
      { key: 'drinks', slug: 'drunken-goddess-reflux-drink-tier-list' },
      { key: 'endings', slug: 'drunken-goddess-reflux-all-endings-guide' },
      { key: 'codes', slug: 'drunken-goddess-reflux-codes-and-passwords' },
    ],
    quickTopics: [
      { key: 'femmeSoule', slug: 'drunken-goddess-reflux-femme-soule-boss-guide' },
      { key: 'spiritum', slug: 'drunken-goddess-reflux-spiritum-lethal-shot-guide' },
      { key: 'icePick', slug: 'drunken-goddess-reflux-intoxication-ice-pick-guide' },
      { key: 'roulette', slug: 'drunken-goddess-reflux-russian-roulette-mechanics' },
    ],
    launchLinkSlug: 'drunken-goddess-reflux-release-date-platforms-specs',
    featuredGuideOrderByLocale: {} as Record<string, string[]>,
  },

  // -------------------------------------------------------------------- footer
  footerKeyTopics: [
    { label: 'Release Date & Specs', slug: 'drunken-goddess-reflux-release-date-platforms-specs' },
    { label: 'Russian Roulette Rules', slug: 'drunken-goddess-reflux-russian-roulette-mechanics' },
    { label: 'Beginner Survival Tips', slug: 'drunken-goddess-reflux-beginner-guide' },
    { label: 'Drink Tier List', slug: 'drunken-goddess-reflux-drink-tier-list' },
    { label: 'All 11 Endings Walkthrough', slug: 'drunken-goddess-reflux-all-endings-guide' },
    { label: 'Femme Soule Boss Guide', slug: 'drunken-goddess-reflux-femme-soule-boss-guide' },
  ],

  // ---------------------------------------------------------------------- ads
  ads: {
    enabled: true,
    preview: process.env.NEXT_PUBLIC_AD_PREVIEW === '1',
    /** AdSense is mounted account-wide in the <head> for ownership verification.
     *  Visible units are Adsterra, which approves instantly. */
    adsenseClient: 'ca-pub-7733402184034568',
    adsterra: {
      /* Verified keys from Adsterra Get Code (website 6261218, drunkengoddessreflux.quest, Approved).
         Placement IDs: leaderboard 32720162, rail 32720160, dock 32720161. */
      leaderboard: {
        enabled: true,
        key: 'ab8cf5a061aebccd457b6b3d011ce768', // 728x90_1 (32720162)
        scriptUrl: 'https://bauval.org/22/ab8cf5a061aebccd457b6b3d011ce768',
      },
      rail: {
        enabled: true,
        key: 'f92dc786875339a683899cde0bec6f90', // 160x600_1 (32720160)
        scriptUrl: 'https://bauval.org/22/f92dc786875339a683899cde0bec6f90',
      },
      dock: {
        enabled: true,
        key: '79f3a3fcadcacb6e84c282fb1217f223', // 320x50_1 (32720161)
        scriptUrl: 'https://bauval.org/22/79f3a3fcadcacb6e84c282fb1217f223',
      },
    },
  },

  // ---------------------------------------------------------------- analytics
  analytics: {
    enabled: true,
    gaId: process.env.NEXT_PUBLIC_GA_ID || 'G-0H0LVJYB11',
  },

  // ----------------------------------------------------------------- external
  external: {
    store: 'https://store.steampowered.com/app/4150720/Drunken_Goddess_Reflux/',
    /** Button label reflecting post-launch Steam status and base price. */
    storeLabel: 'Buy on Steam ($4.99)',
  },

  // -------------------------------------------------------------------- media
  /** Official media, normally generated by scripts/fetch_steam_media.py.
   *
   *  Everything here is hot-linked from the publisher's own CDN rather than
   *  committed to the repo. */
  media: {
    youtubeId: "",
    steamMovieId: "257475337",
    trailerTitle: "Drunken Goddess Reflux_2nd Trailer",
    trailerCredit: "Alliance Arts",
    screenshotCredit: "Alliance Arts / WHO YOU",
    trailerPoster: "/images/media/official-0f5b4be624b85ac0.jpg",
    screenshots: [
      { url: "/images/media/official-522dcbe6b1a29829.jpg", alt: "Drunken Goddess Reflux gameplay screenshot 1" },
      { url: "/images/media/official-92e0a6e52cd8bf68.jpg", alt: "Drunken Goddess Reflux gameplay screenshot 2" },
      { url: "/images/media/official-31d20e7bb256d5e7.jpg", alt: "Drunken Goddess Reflux gameplay screenshot 3" },
      { url: "/images/media/official-ada9761550db30b9.jpg", alt: "Drunken Goddess Reflux gameplay screenshot 4" },
      { url: "/images/media/official-785d87248d6e93a2.jpg", alt: "Drunken Goddess Reflux gameplay screenshot 5" },
      { url: "/images/media/official-8ca8d8d7d0f3a7fc.jpg", alt: "Drunken Goddess Reflux gameplay screenshot 6" },
    ] as { url: string; alt: string; caption?: string }[],
    imageSizes: {} as Record<string, { width: number; height: number }>,
  },

  // ------------------------------------------------------------------ contact
  contactEmail: 'tabriage@gmail.com',
} as const;

export type SiteConfig = typeof siteConfig;
