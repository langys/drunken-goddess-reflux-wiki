import { siteConfig } from './site.config';

export type PageEntry = {
  /** Full URL segment under the hub: `<Game-Name>-<intent>` */
  slug: string;
  hub: keyof typeof siteConfig.hubs;
  title: string;
  description: string;
  /** 1 = must ship in the first batch, 2 = second batch, 3 = long tail */
  priority: 1 | 2 | 3;
};

/**
 * The site map. This drives the sitemap, the hub listings and the "what is still
 * missing" check. Keep it in sync with /content/<locale>/*.md — every entry here
 * should have a markdown file, and vice versa.
 */
export const pages: PageEntry[] = [
  // --- Hub: guide ---
  {
    slug: 'drunken-goddess-reflux-beginner-guide',
    hub: 'guide',
    title: 'Beginner Guide: 3-Glass Rules, Candles & Survival Tips',
    description: 'Essential post-launch beginner guide for Drunken Goddess Reflux. Master 3-glass shot rounds, overhead ABV clues, Candles, and Drunken Deception cards.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-russian-roulette-mechanics',
    hub: 'guide',
    title: 'Russian Roulette Rules: 3-Glass Math, Multipliers & Odds',
    description: 'Complete post-launch rules for Drunken Goddess Reflux: 3-glass shot pools, overhead ABV numbers, Double/Triple multipliers, and Femme\'s Deception cycle.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-intoxication-ice-pick-guide',
    hub: 'guide',
    title: 'Cool Off, Candles & Intoxication Guide',
    description: 'Master intoxication thresholds, Player Level Candles (Lv 3, 6, 10), Overkill rules, and Cool Off card trade-offs in Drunken Goddess Reflux.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-femme-soule-boss-guide',
    hub: 'guide',
    title: 'Femme Soule Boss Guide: Deception Rules & Story Counters',
    description: 'Complete Femme Soule character guide and duel boss tactics in Drunken Goddess Reflux: Femme\'s Deception rules, Level 1–4 progression, and card counters.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-pandemonium-bar-secrets',
    hub: 'guide',
    title: 'Pandemonium Bar Secrets: Souls, Keys, Paintings & Bunny',
    description: 'Complete Pandemonium Bar exploration guide for Drunken Goddess Reflux: Sin Souls, 3 Cursed Souls, Silver & Golden Keys, 3 paintings, and the Black Bunny.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-survival-strategies',
    hub: 'guide',
    title: 'Level 4 & 99 Showdowns Survival Guide',
    description: 'Advanced post-launch survival strategies for Story Level 4 and 99 Showdowns in Hell: overhead ABV math, Hangover counters, and Bell of Confusion combos.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-drunken-tricks-guide',
    hub: 'guide',
    title: 'Drunken Deception Cards Guide: All 10 Cards & Combos',
    description: 'Complete guide to all 10 Drunken Deception cards in Drunken Goddess Reflux: Check, Double Fist, Cool Off, Pukey Kiss, Bell of Confusion, and 99 ABV combos.',
    priority: 1,
  },

  // --- Hub: drinks ---
  {
    slug: 'drunken-goddess-reflux-drink-tier-list',
    hub: 'drinks',
    title: 'Drink Tier List: Best House Specials & Lethal Pours',
    description: 'Post-launch Drunken Goddess Reflux drink tier list ranking Hellspirytus, Astaquila, Water, and all 7 Deadly Sins House Specials by risk and match impact.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-spiritum-lethal-shot-guide',
    hub: 'drinks',
    title: 'Hellspirytus & Astaquila Trap Guide',
    description: 'How Hellspirytus (9 ABV), Astaquila scaling, and Spiritum-tier lethal pours work in Drunken Goddess Reflux, plus how to hit 99 ABV and counter traps.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-all-drinks-proof-catalog',
    hub: 'drinks',
    title: 'All Drinks & House Specials: ABV Rules & Sin Souls',
    description: 'Verified Drunken Goddess Reflux drink database: how overhead ABV bands (1, 3, 9, ?), Water, Hellspirytus, Astaquila, and all 7 Deadly Sins House Specials work.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-cocktail-recipes-mixology',
    hub: 'drinks',
    title: 'All 7 Sin Specials & Sin Souls Guide',
    description: 'How to unlock all 7 Seven Deadly Sins House Specials in Drunken Goddess Reflux: Sin Souls locations, Coin unlocks, Leviavit order, and card upgrades.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-brimstone-absinthe-guide',
    hub: 'drinks',
    title: 'Lucifabsinthe & Leviavit Unlock Guide',
    description: 'How to unlock and drink Lucifabsinthe (Prideful Soul I) and Leviavit (Envious Soul I) in Drunken Goddess Reflux—including the 4-special prerequisite.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-holy-water-contraband',
    hub: 'drinks',
    title: 'Water (0 ABV) & Doping Survival Guide',
    description: 'How 0 ABV Water duds, Heaven or Hell flips, Doping (Demon\'s Liver), and Breakthrough resets help you survive high-proof turns in Drunken Goddess Reflux.',
    priority: 1,
  },

  // --- Hub: endings ---
  {
    slug: 'drunken-goddess-reflux-all-endings-guide',
    hub: 'endings',
    title: 'All 11 Endings Guide: Complete Unlock Matrix & Routes',
    description: 'Unlock all 11 endings in Drunken Goddess Reflux—including Perdition, Cocytus, Riveder Le Stelle, Goddess Regained, and Paradise Lost—without lockouts.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-true-ending-freedom',
    hub: 'endings',
    title: 'True Ending: Goddess Regained & Escape',
    description: 'Complete walkthrough for GODDESS REGAINED (True End) and RIVEDER LE STELLE in Drunken Goddess Reflux: Silver Key, Golden Key, and Goddess Fragment.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-eternal-partner-ending',
    hub: 'endings',
    title: 'Paradise Lost & Lussuria Endings Guide',
    description: 'Unlock PARADISE LOST (Happy End) and LUSSURIA (Bad End) in Drunken Goddess Reflux: Level 4 Keep Toasting choice, Femme\'s room visits, and 99 Showdowns unlock.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-hell-bartender-ending',
    hub: 'endings',
    title: 'A Toast to Hell & 99 Showdowns Guide',
    description: 'Complete guide to unlocking 99 Showdowns in Hell and earning the A TOAST TO HELL Happy Ending in Drunken Goddess Reflux with high-ABV card builds.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-mutual-reflux-secret-ending',
    hub: 'endings',
    title: 'Cocytus & Secret Bad Endings Guide',
    description: 'Unlock COCYTUS (I\'m In trophy) and BEHOLD, HELL IS WITHIN YOU in Drunken Goddess Reflux: restroom Cursed Souls order and Level 4 Fragment pitfalls.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-seven-flavors-of-ruin-breakdown',
    hub: 'endings',
    title: 'All 7 Bad Endings: Complete Triggers',
    description: 'Complete checklist of all 7 Bad Endings in Drunken Goddess Reflux: Perdition, Lussuria, Darling Died, Self-Pollution, Pandora\'s Box, Cocytus, and Behold.',
    priority: 1,
  },

  // --- Hub: codes ---
  {
    slug: 'drunken-goddess-reflux-codes-and-passwords',
    hub: 'codes',
    title: 'Codes & Secrets: Are There Promo Codes? (Unlock Guide)',
    description: 'Truth about Drunken Goddess Reflux promo codes, plus every real in-game secret: Cursed Souls, the Black Bunny, 3 paintings, and 99 Showdowns.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-steam-achievements-guide',
    hub: 'codes',
    title: 'Steam Achievements Guide: All 35 Trophies & 100% Roadmap',
    description: 'Complete 35 Steam achievements guide for Drunken Goddess Reflux (21 visible + 14 hidden), covering all 11 endings, House Specials, 99 ABV, and the Black Bunny.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-release-date-platforms-specs',
    hub: 'codes',
    title: 'Release Date, Price ($4.99), Languages & PC Specs',
    description: 'Drunken Goddess Reflux is out now on Steam (Dec 8, 2026) for $4.99. Official PC specs, 15 languages, soundtrack/artbook DLCs, and rating info.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-pc-controls-and-settings',
    hub: 'codes',
    title: 'PC Controls, Controller & Deck Guide',
    description: 'Verified PC input and platform guide for Drunken Goddess Reflux: keyboard & mouse, Full Controller Support (DualShock / DualSense), Steam Cloud, and display tips.',
    priority: 1,
  },
  {
    slug: 'drunken-goddess-reflux-ost-demons-shot-tracklist',
    hub: 'codes',
    title: 'OST, Aiobahn +81 & Yunyun Collab Guide',
    description: 'Verified Drunken Goddess Reflux Soundtrack DLC ($7.99, App 5614660), DEMON\'S SHOT theme by Aiobahn +81 & DEMONDICE, Nanahira vocals, and Yunyun Syndrome collab.',
    priority: 1,
  },
];
