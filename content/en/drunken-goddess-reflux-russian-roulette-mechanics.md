---
title: "Russian Roulette Rules: 3-Glass Math, Multipliers & Odds"
description: "Complete post-launch rules for Drunken Goddess Reflux: 3-glass shot pools, overhead ABV numbers, Double/Triple multipliers, and Femme's Deception cycle."
hub: "guide"
slug: "drunken-goddess-reflux-russian-roulette-mechanics"
published: "2026-11-14"
modified: "2026-12-11"
image: "/images/guides/russian-roulette.webp"
imageAlt: "Drunken Goddess Reflux 3-Glass Russian Roulette Mechanics"
imageCaption: "Evaluating three unlabelled glasses, overhead ABV spread bottles, and table multipliers."
quickGuide:
  - "Each round deals 3 shot glasses with hidden liquid—overhead bottles show the pool's ABV spread (1, 3, 9, ?)."
  - "You win the round when Femme Soule overflows first (Pukey); hitting your own cap costs a Candle life."
  - "Every 3 glasses Femme drinks triggers Femme's Deception, changing table rules mid-match."
  - "Always track effective ABV after Double/Triple modifiers so Demon's Blessing does not backfire."
  - "Question marks (?) hide specific pours until revealed with Check or drunk by either side."
calculator:
  heading: "Interactive 3-Glass ABV & 99 Cap Calculator"
  subtitle: "Test how Double, Triple, and Demon's Blessing scale base overhead bottles—including exact 99 ABV combos."
  unitLabel: "ABV"
  cap: 99
  capLabel: "99 ABV Reached! Triggers the '99' Steam achievement on glass selection."
  presets:
    - label: "1 / 1 / 9 (Standard)"
      values: [1, 1, 9]
    - label: "1 / 3 / 9 (Balanced)"
      values: [1, 3, 9]
    - label: "3 / 3 / 9 (High Risk)"
      values: [3, 3, 9]
    - label: "0 / 3 / 9 (Water Chaser)"
      values: [0, 3, 9]
  modifiers:
    - id: "double"
      label: "Double Rule"
      factor: 2
    - id: "triple"
      label: "Triple Rule"
      factor: 3
    - id: "blessing"
      label: "Demon's Blessing"
      factor: 4
cards:
  - title: "1 Check Solves a 2-Glass Board"
    body: "Once one glass is drunk from a known 3-glass spread, checking a single remaining cup reveals BOTH cups with 100% certainty—never waste two Check cards on a 2-glass table."
  - title: "Effective ABV Over Base ABV"
    body: "Always read the live effective number before playing Demon's Blessing. Stacking multipliers onto an already-tripled 3 ABV cup turns a mild pour into a lethal trap."
  - title: "Overkill (+10) Farms Coins"
    body: "Pushing Femme Soule 10 or more points past her intoxication limit triggers Overkill, awarding bonus Coins you need for Seven Deadly Sins Souls."
faq:
  - q: "How do Russian roulette rounds work in Drunken Goddess Reflux?"
    a: "Each duel phase puts 3 unmarked shot glasses on the bar counter. Bottles above the bar indicate the ABV spread (such as 1, 3, 9, or ?), letting you deduce safe turns versus lethal pours as you alternate drinking and play deception cards."
  - q: "What happens when a table multiplier like Triple is active?"
    a: "Active Femme's Deception multipliers scale the effective ABV of pours on the counter (e.g., a 3-ABV shot becomes 9 ABV). Watch the effective ABV number closely before playing Demon's Blessing on top."
  - q: "What is the 99 ABV rule cap and how do you hit it?"
    a: "Any single glass caps at 99 ABV on display. Stacking Demon's Blessing alongside Double/Triple rules on a high-ABV pour reaches 99 ABV during glass selection, immediately unlocking the 99 Steam achievement."
---

At its core, **Drunken Goddess Reflux** (`PUKEY GODDESS SHOT TRICK`) transforms classic Russian roulette into an elimination-math duel inside Pandemonium Bar. Instead of six revolver chambers, every round revolves around **three shot glasses**, **overhead ABV pool hints**, and **dynamic rule multipliers** that rewrite lethal thresholds every three sips.

Use the interactive calculator above to test exact multiplier math, then study the deduction tables below to turn 50/50 guesses into guaranteed wins.

---

## 3-Glass Pool Structure & Deduction Math

![3-Glass Russian Roulette Setup](/images/guides/steam-screenshot-1.webp "Inspecting three hidden shot glasses beneath the overhead ABV pool indicators.")

Before picking a glass or casting a card, map the **overhead bottles** (`1`, `3`, `9`, or `?`) against how many glasses remain on the table:

| Glasses Left | Overhead Info Known | Blind Safe Odds (1 Trap) | Odds After 1 `Check` Card | Optimal Play |
| :--- | :--- | :--- | :--- | :--- |
| **3 Glasses** | Known (`1 / 1 / 9`) | **66.7%** (2 of 3) | **100%** (trap found) or **50%** | Take 1 blind shot at low meter, or `Check` when near cap |
| **2 Glasses** | 1 Safe + 1 Trap left | **50.0%** (coin flip) | **100%** (full board solved) | Never coin-flip lethal traps—cast `Check` or `Breakthrough` |
| **1 Glass** | 1 Trap left | **0%** (forced hit) | Known lethal | Smash with **Breakthrough**, tank with **Doping**, or flip via **Heaven or Hell** |
| **3 Glasses** | Hidden (`? / ? / ?`) | Unknown | Reveals 1 exact pour | Prioritize `Check` or `Water Chaser` cycling before risking multipliers |

---

## Multipliers, Effective ABV & Reaching the `99 ABV` Cap

Base bottle values are only the starting layer. Four systems scale shot strength mid-round:

1. **Femme's Deception Multipliers (`Double` / `Triple`)**: Table rules double or triple base values across pours (e.g., `3 × 3 = 9 ABV`). Avoid redundantly stacking multipliers onto an already-inflated board unless turn order guarantees Femme drinks it.
2. **Demon's Blessing Card**: Multiplies a single chosen glass's ABV sharply (scaling higher at upgraded [Drunken Deception card](/guide/drunken-goddess-reflux-drunken-tricks-guide) ranks).
3. **Astaquila Dynamic Scaling**: Late-round **Astaquila** scales from **half of Femme Soule's current intoxication**, making it mild early and devastating once she crosses 50%+.
4. **The `99 ABV` Hard Display Cap**: Any glass caps at **99 ABV** on screen. Combining *Demon's Blessing* with *Double* or *Triple* on a `9 ABV` / **Hellspirytus** glass hits `99` during glass selection and pops the **99** [Steam achievement](/codes/drunken-goddess-reflux-steam-achievements-guide) immediately—you do **not** need to survive drinking it!

---

## Femme's Deception: The 3-Glass Rule Clock

![Femme's Deception Table Rule Shifts](/images/guides/steam-screenshot-3.webp "Every 3 glasses Femme drinks activates a new Femme's Deception rule on the counter.")

Every time [Femme Soule](/guide/drunken-goddess-reflux-femme-soule-boss-guide) drinks **3 glasses**, a **Femme's Deception** shift triggers:

- **Water Chaser**: Injects `0 ABV` **Water** duds into the pool—ideal for passing turns cleanly when ahead.
- **Armageddon**: Shifts the pool toward dangerous `9 ABV` **Hellspirytus** spawns—hold **Breakthrough** before her 3rd sip lands.
- **Coin Surge Modifiers**: Doubles Coin payouts—push for **Overkill** (`+10` over cap) to accelerate Sin Soul purchases.
- **Hangover (Story Level 4+)**: Corrupts one unspent hand card into a **Bad Buzz** penalty card.

---

## Candles, Overkill & Loss Outcomes

- **Candles (Extra Lives)**: Earned permanently at **Player Levels 3, 6, and 10**, absorbing non-0-Candle losses so you wake in the restroom and keep climbing.
- **Overkill (`+10` Over Cap)**: Inflicting Overkill on Femme drops bonus Coins; taking an Overkill loss and slipping on the restroom stairs triggers **DARLING DIED**.
- **0-Candle Loss (`PERDITION`)**: Losing with zero Candles triggers *PERDITION* and resets Story Level while preserving Coins, Player Level, and achievements.

Practice early openings in our [Beginner Guide](/guide/drunken-goddess-reflux-beginner-guide), compare special pours in the [Drink Tier List](/drinks/drunken-goddess-reflux-drink-tier-list), or plan your route in our [All 11 Endings Tracker](/endings/drunken-goddess-reflux-all-endings-guide).
