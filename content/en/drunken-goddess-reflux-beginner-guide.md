---
title: "Beginner Guide: 3-Glass Rules, Candles & Survival Tips"
description: "Essential post-launch beginner guide for Drunken Goddess Reflux. Master 3-glass shot rounds, overhead ABV clues, Candles, and Drunken Deception cards."
hub: "guide"
slug: "drunken-goddess-reflux-beginner-guide"
published: "2026-11-14"
modified: "2026-12-11"
image: "/images/guides/beginner-guide.webp"
imageAlt: "Drunken Goddess Reflux Beginner Gameplay and 3-Glass Roulette Table"
imageCaption: "Reading the 3 shot glasses and overhead ABV numbers against Femme Soule in Pandemonium Bar."
quickGuide:
  - "Each round deals 3 shot glasses with hidden contents; overhead bottles show the active ABV spread."
  - "You want Femme Soule to vomit first by pushing her intoxication past capacity before yours hits max."
  - "Drunken Deception cards require minimum Intoxication thresholds to play—do not fear getting tipsy."
  - "Candles act as extra lives earned at Player Levels 3, 6, and 10; 0-Candle loss triggers PERDITION."
  - "Explore Pandemonium Bar after every win for Sin Souls, Cursed Souls, and the +50 Coin Black Bunny."
calculator:
  heading: "Interactive 3-Glass ABV & Multiplier Simulator"
  subtitle: "Pick an overhead bottle spread and toggle active table rules to see effective ABV per shot."
  unitLabel: "ABV"
  cap: 99
  capLabel: "99 ABV Cap Hit — unlocks the '99' Steam achievement!"
  presets:
    - label: "1 / 1 / 9 (Mild + 1 Trap)"
      values: [1, 1, 9]
    - label: "1 / 3 / 9 (Mixed Pool)"
      values: [1, 3, 9]
    - label: "3 / 3 / 9 (Heavy Pool)"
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
  - title: "Getting Tipsy Unlocks Your Deck"
    body: "You cannot play Drunken Deception cards at 0% Intoxication. Taking safe 1 ABV shots early unlocks Check, Breakthrough, and Cool Off so you control mid-round traps."
  - title: "Player Level Never Resets"
    body: "Even if a 0-Candle loss sends you through PERDITION, your permanent Player Level, unlocked Candles (Levels 3, 6, 10), Coins, and achievements stay intact."
  - title: "Always Sweep the Bar After Wins"
    body: "Walking straight back to the stool skips Sin Souls (which unlock House Specials and upgrade cards to MAX), restroom Cursed Souls, and the +50 Coin Black Bunny."
faq:
  - q: "How do the 3 shot glasses and overhead numbers work in Drunken Goddess Reflux?"
    a: "Every round places 3 shot glasses between you and Femme Soule. Look at the bottles/numbers displayed above the bar (such as 1, 3, 9, or ?) to read the strength band in the current 3-glass pool before picking."
  - q: "What are Candles and what happens when you run out?"
    a: "Candles act as extra lives/retries during matches, unlocked as your Player Level rises (Levels 3, 6, and 10). Losing a showdown with zero Candles triggers the PERDITION ending and restarts your run while keeping Player Level, Coins, and achievements."
  - q: "Why can't I play my Drunken Deception cards at 0% Intoxication?"
    a: "Drunken Deception cards require you to reach an active Intoxication threshold before triggering. You must drink enough to unlock your tricks, then use cards like Check, Cool Off, or Pukey Kiss before puking."
  - q: "Should you explore the bar after winning a match?"
    a: "Yes. Always sweep the bar counter, Femme's room, and the restroom after victories to buy Seven Deadly Sins Souls with Coins, track Cursed Souls, and spot the hidden Black Bunny for +50 free Coins."
---

Welcome to **Pandemonium**, the neon-lit bar at the bottom of Hell. In **Drunken Goddess Reflux** (`PUKEY GODDESS SHOT TRICK`), you face [Femme Soule](/guide/drunken-goddess-reflux-femme-soule-boss-guide) in a roguelike shot-glass Russian roulette showdown. Push her intoxication past her cap first (**Pukey**) and you win; overflow first and you burn a **Candle**—or lose your run entirely if you have zero Candles left.

Once you master **overhead ABV reading**, **Intoxication thresholds for cards**, **Candles**, and **post-win bar sweeps**, early Story Levels become controlled probability puzzles rather than blind coin flips. Use the interactive simulator above to preview how table multipliers transform a standard 3-glass pool. (Looking for PC specs or Steam pricing? See our [Release Date & PC Guide](/codes/drunken-goddess-reflux-release-date-platforms-specs).)

---

## Core Loop: 3 Shot Glasses & Overhead ABV Spread

![Russian Roulette 3-Glass Match Interface](/images/guides/steam-screenshot-1.webp "Three unlabelled shot glasses and the overhead ABV spread above the Pandemonium bar.")

Every drinking phase places **three unlabelled shot glasses** between you and Femme Soule:

1. **Read the Overhead Clues First**: Hanging above the bar are bottles labeled with values like **1**, **3**, **9**, or hidden **?**. These show the exact base ABV spread hidden inside the current three glasses. If the bottles read `1 / 1 / 9`, you have a **66.7% chance** of drawing a safe `1 ABV` shot on Turn 1—and once you spot the `9`, both other cups are guaranteed safe.
2. **Calculate Effective ABV Under Multipliers**: Every 3 drinks Femme takes activates **Femme's Deception**, triggering rules such as *Double* (`×2`) or *Triple* (`×3`). A base `3` under *Triple* hits for **9 ABV**—check the effective number before touching any cup or casting *Demon's Blessing*.
3. **Check What You Want to Leave Behind**: When you unlock **Check**, use it on a glass you *intend to leave for Femme*. If it reveals a heavy `9 ABV` or **Hellspirytus** trap, grab one of the safer glasses and force her into the danger slot.

For full probability tables and `99 ABV` stacking math, read [Russian Roulette Mechanics Explained](/guide/drunken-goddess-reflux-russian-roulette-mechanics).

---

## Turn-by-Turn Opening Playbook (How to Win Story Level 1)

| Turn / Stage | Board State | Recommended Move | Why It Works |
| :--- | :--- | :--- | :--- |
| **Turn 1 (0% Meter)** | Overhead `1 / 1 / 9` or `1 / 3 / 9` | Take one safe blind pick if odds are 2-in-3 | Builds the early Intoxication needed to unlock **Check** and utility cards |
| **Mid-Round (Tipsy)** | 2–3 glasses left, `Check` unlocked | Light up a suspected trap glass | Solves the remaining board with 100% certainty |
| **Femme's 3rd Drink** | Rule shift incoming | Hold **Breakthrough** or **Doping** | Cushions sudden *Triple* or *Armageddon* spikes |
| **Finisher Window** | Femme > 60% meter, high ABV remaining | Play **Bell of Confusion** or **Pukey Kiss** | Pushes Femme into **Overkill** (`+10` over cap) for bonus Coins |
| **Post-Victory** | Free roam inside Pandemonium | Sweep bar, restroom & Femme's room | Buy **Sin Souls**, grab wall **Silver Key**, and hunt the **Black Bunny** (`+50g`) |

---

## Candles, Player Level & Cool Off Risk

- **Permanent Player Level**: Every glass you drink fills your permanent Player Level bar, which never resets on Game Over. Reaching **Player Levels 3, 6, and 10** permanently awards extra **Candles** (lives) that wake you up in the restroom after a defeat.
- **Zero-Candle PERDITION**: Losing a match while sitting at **0 Candles** triggers the **PERDITION** bad ending and restarts your Story Level—we actually recommend letting *PERDITION* happen once on an early 0-Candle run while it is effortless!
- **Cool Off Trade-Off**: Playing the **Cool Off** card drops current intoxication immediately (e.g., `-8`), but **permanently lowers your maximum cap** for that phase. Reserve it for emergencies—spamming it down to zero cap triggers **SELF-POLLUTION**. See [Cool Off & Candles Mechanics](/guide/drunken-goddess-reflux-intoxication-ice-pick-guide).

---

## Post-Win Bar Sweep: Never Skip Exploration

![Exploring Pandemonium Bar After Winning a Match](/images/guides/steam-screenshot-7.webp "Checking the bar mirror, restroom, and glowing Sin Souls between matches.")

After beating Femme Soule, resist sitting right back down on the stool. Follow this 30-second loop after every win:

1. **Bar Wall Mirror**: Check it after 3 wins on Level 1 (**Silver Key**) and 3 wins on Level 2 (**Golden Key**).
2. **Glowing Sin Souls**: Spend Coins on glowing blue/purple orbs around the tavern (*Prideful*, *Greedy*, *Lustful*, *Envious*, *Gluttonous*, *Wrathful*, *Slothful* Soul I) to add all **7 House Specials** and upgrade your [Drunken Deception cards](/guide/drunken-goddess-reflux-drunken-tricks-guide) toward MAX.
3. **Hidden Black Bunny**: Glance around bar corners and Femme's room for the small black bunny—clicking it awards **+50 Coins** and the hidden **Bunny** achievement.
4. **Restroom Mirror (Cursed Souls)**: Track the **3 Cursed Souls** here, but **do not swallow the 3rd one** until after you open the two-key door for **RIVEDER LE STELLE**!

---

## 4 Beginner Mistakes That Ruin Early Runs

1. **Playing Too Scared at 0% Intoxication**: Avoiding mild `1 ABV` drinks keeps your deception cards greyed out when you need *Check* on heavier rounds.
2. **Hoarding Cards on Story Level 4**: Femme's Level 4 *Hangover* rule turns unspent cards into **Bad Buzz**—spend good utility before she triggers her 3-drink clock.
3. **Ignoring Sin Soul Upgrades**: Skipping Coins and Sin Souls leaves *Bell of Confusion* with miss chances and *Check* without bonus auto-reveals.
4. **Collecting All 3 Cursed Souls Early**: Picking up the 3rd Cursed Soul before using your Silver & Golden Keys overrides *RIVEDER LE STELLE* into *COCYTUS*.

Next up: browse the [Drink & House Specials Tier List](/drinks/drunken-goddess-reflux-drink-tier-list), [All 11 Endings Tracker](/endings/drunken-goddess-reflux-all-endings-guide), and [35 Steam Achievements Tracker](/codes/drunken-goddess-reflux-steam-achievements-guide).
