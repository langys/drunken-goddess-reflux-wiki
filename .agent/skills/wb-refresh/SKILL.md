---
name: wb-refresh
description: Read-only content freshness audit producing a prioritized update plan. Triggers: 内容保鲜, 过期内容, freshness audit, 哪些文章该更新了, refresh stale content, codes 过期.
---

# wb-refresh — Freshness Audit (READ-ONLY)

**This skill modifies nothing.** It produces a prioritized list of what to update and why. Rewriting is a separate, user-approved step.

## Workflow

### Step 1 — Run the deterministic audit

```bash
npm run audit:freshness
```

This reports per article: P0 (time-sensitive hubs like release/news >30d, or any page >180d), P1 (>90d), P2 (>60d), TR (translation lagging the English source >14d).

### Step 2 — Enrich with external signals (when available)

For the top P0/P1 items, check what actually changed in the game since `modified`:

- Official channels: Steam news page, Steam Store API (`coming_soon`, price, languages, PC specs, achievements), developer blog/X, official Discord announcements.
- **Event-Driven P0 Override (Critical)**: Calendar age (`modified`) CANNOT detect external launch/patch events (`audit:freshness` can read `0` P0 while the live site still serves obsolete pre-release speculation!). Whenever a game hits **Launch Day (`T+0`)**, drops a major patch, or shifts from pre-release estimates to confirmed retail facts (price, ending count, achievement count, promo-code status), **all pre-release pages become P0 immediately** regardless of calendar age. Delaying post-launch fact correction during peak traffic causes severe pogo-sticking and a Day-2 ranking collapse.
- If the site serves high-impression pages whose facts were updated, verify Google's `lastCrawlTime` via GSC URL Inspection (`inspection_batch`) and explicitly queue re-indexing for the top updated URLs—do not wait passively for natural recrawl while SERP snippets still show old guesses.
- For games with codes pages: verify whether text promo codes actually exist in the retail build; if not, keep the indexed URL and convert it honestly to an exploration/unlockables guide (never invent codes and never 404 an indexed URL).

If the user has GSC/Bing export data, compare daily time-series around launch (`analytics_time_series`, `bing_analytics_time_series`) and note which stale pages get impressions — those are revenue-critical and bounce-sensitive.

### Step 3 — Produce the plan

A markdown table, sorted by priority:

| Priority | Page | Why stale | What to update | Effort |
|----------|------|-----------|----------------|--------|

Rules for the plan:

- Each row names the **concrete sections** that need new facts (not "refresh the page").
- Batch related pages (same hub, same game update) into one work item.
- Translations (TR rows) always list which English sections changed, so the translator doesn't re-read the whole article.
- End with a recommendation: which 3 pages to do this week, and which can wait.

### Step 4 — Hand off

Present the plan and ask the user which items to execute. Only then switch to writing (using `wb-new-article` rules for each rewrite: gates `npm run check:content && npm run build`, and bump `modified` to today's date).

**Do not bump `modified` without substantive content changes** — fake freshness is a known spam signal and erodes trust with both Google and readers. Expired codes are **kept, marked expired, never deleted** — "is X still working" is valuable long-tail traffic.
