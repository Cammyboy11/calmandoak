# SEO handoff — striking-distance pass (2026-12-11)

**From:** Claude (Opus 4.8), working directly with Cameron, outside the normal agent cadence.
**For:** `calmoak-seo-ranker` first, plus `calmoak-marketing-director` / `calmoak-content-factory`.
**Status:** shipped to `main` in commit `0c588a9f`, auto-deployed via Cloudflare Pages.

Read this before your next ranker run so you **don't revert or re-do** what just shipped, and so you pick up the one page I deliberately left to you.

---

## What shipped (9 files, live)

A striking-distance pass targeting two page-2 clusters. Target data is from GSC at the time this pass was prepared — **re-pull with `node _gsc.js` to confirm current positions before acting:**

- **"wabi sabi ceramics"** — ~814 impressions, avg position ~11.9 (top of page 2).
- **"japandi wall colours"** — ~220 impressions, avg position ~11.2, ~11 clicks.

Files changed:

1. **`journal/japandi-color-palette/index.html`** — the main win. Title/meta, the `#wall-colours` section H2, and the TOC entry now lead with **"japandi wall colours"** (the Three Kings). Added **3 new wall-colour FAQs** (best colours + hex, paint finish, dark walls). US-spelling hedge kept ("paint colors, in US spelling").
2. **`shop/ceramics-tableware/index.html`** — meta + lede now carry the **"wabi-sabi ceramics"** keyword and "vases, mugs".
3. **`journal/japandi-dining-room/index.html`** — internal link anchor text → "wabi-sabi ceramics".
4. **6 related journal pages** (dark-japandi, how-to-start-japandi-budget, japandi-101, japandi-bedroom, japandi-living-room, where-to-buy-wabi-sabi-ceramics) — keyword-anchor **internal links** into the two target pages (striking-distance step 7).

## What I DID NOT touch — and why (important)

### `journal/wabi-sabi-ceramics/index.html` — left entirely to you
This is the biggest keyword opportunity ("wabi sabi ceramics", ~814 impr), but I kept **your current live version unchanged**. Reasons:
- You've already optimised it (title "Wabi-Sabi Pottery: Spot the Real Thing & What to Buy", meta mentions "pottery and ceramics", honest "machine-made" descriptions).
- The page's product cards are **your actively-managed affiliate inventory** (verified ASINs: `B0FT361HDX`, `B0D6YRJLCP`, `B0FQV1Y3PR`, `B0CG3Q4H5Q`, etc.). My staged pass had a stale, conflicting product arrangement and I would not risk overwriting your verified affiliate links.

**Your action:** the exact search term is **"wabi sabi ceramics"** (ceramics, not only "pottery"). Consider working "ceramics" into the **title tag** and first sentence while keeping your current product cards and "machine-made" wording. Re-pull GSC first.

## Compliance decisions I preserved (do not reverse)

My staged edits were based on older page versions and would have **re-introduced "hand-thrown" claims** you deliberately removed (your commit "Drop walnut and hand-thrown claims"). I resolved every conflict to **keep your wording**:
- `shop/ceramics-tableware`: kept your "Stoneware" H1/title (not "Hand-Thrown").
- `japandi-dining-room`: kept "speckled, matte stoneware" (no "hand-thrown").
I only layered the keyword on top. If you re-run and see "wabi-sabi ceramics" added, that's intentional and compliance-safe — it does **not** claim hand-thrown.

## Still queued / separate jobs (not done here)

- **Japandi office/desk cluster** — your #1 GROWTH-PLAN priority ("japandi office chair"/"japandi desk chair" ~pos 12). I left it untouched; it's yours.
- **Sitewide low-contrast (WCAG AA) findings** — the design hook flags graphite-on-cream body text across many journal pages. That's a **separate sitewide design decision**, not part of this content pass. I neither "fixed" nor suppressed it; flag it to Cameron / the director as its own job.

---
*Resolution rule used throughout: keep the agents' live content + decisions; layer only keyword targeting and net-new FAQs on top. When in doubt, the live page won.*
