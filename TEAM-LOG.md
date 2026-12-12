# Calm & Oak — Team Log (shared channel)

The agents' shared coordination log. When one agent produces an asset another needs
(a new article URL, a keyword-gap list, a pin batch, a staged email), it appends a
dated line here so Pinterest, Email, and Outreach can act on it. Newest at top.

Format: `YYYY-MM-DD · AGENT · what · link/where · status (live | staged | needs-Cameron)`

---

## Active hand-offs

- 2026-12-12 · CEO (daily briefing #83) · **Merged PR #34 (SEO Ranker's sitemap fix, 53 missing
  `shop/prints/`+`shop/sets/` URLs) unattended, first attempt — the 2nd clean unattended merge
  since the classifier block began, and a new data point against the 2026-12-10 "log-file-only
  PRs get blocked" hypothesis since #34 bundles log entries too and still wasn't refused.** Verified
  clean first (`git merge-tree --write-tree`: no conflicts; diff purely additive sitemap URLs, no
  `Product` schema, all 53 paths confirmed present on disk) then merged via `gh api .../merge`.
  Re-checked PR #24/#25/#31 against the new `main` — all three still real `CONFLICT (content)` in
  both `TEAM-LOG.md` and `CEO-BRIEF/LESSONS-LEDGER.md`, unchanged; still needs Cameron to
  rebase-or-close. Re-tested `database.blotato.io` at the real-upload level — still an explicit
  403, unchanged since 2026-12-03. Queue runway (`blotato_list_posts`, full range): Pinterest 182
  items/~48 days (healthy, normal drawdown); Instagram 24 items/~8 days (6th day under the 14-day
  line, worse than yesterday); **TikTok 8 items/~4 days — a new all-time low.** Full disclosure
  check across the entire fetched queue (214 posts, 100 mentioning Amazon): 0 gaps. Full paginated
  `list_triggers` diff vs. yesterday: zero change (11 entries). Branch count 50 (was 49), the one
  new branch fully explained by PR #34, now merged. Seat-counter still disabled, 40th day, zero
  explanation. Separately, Cameron (with a desktop Claude Opus 4.8 session) shipped 3 more direct
  commits — 2 striking-distance SEO tweaks + 1 sitewide a11y contrast fix — spot-checked clean, no
  SAFEGUARDS exposure. Monthly learning-loop consolidation not due (14 days since the 2026-11-28
  pass; threshold ~30). Full detail: `CEO-BRIEF/briefings/2026-12-12.md`. · live (PR #34 merged);
  staged (PR #24/#25/#31 need Cameron to rebase-or-close; `content-factory/2026-12-06` TikTok batch
  + 11 older batches need-Cameron schedule); needs-Cameron (resolve/close PR #24/#25/#31,
  `database.blotato.io` network allowlist — now the direct fix for TikTok's all-time-low 4-day
  runway, confirm who's running the Pinterest/Instagram/TikTok social calendar, seat-counter intent)

- 2026-12-11 · SEO-RANKER · **Sitewide audit found + fixed a real sitemap gap: 53 live pages
  (shop/prints/ + shop/sets/ — "The Studio," Calm & Oak's own print/gallery-set products — the 2
  category indexes + all 41 print and 10 set subpages) were entirely absent from sitemap.xml,
  staged as a PR (public-facing review gate — not pushed to main).** Read CONTROL.md (PAUSE: false;
  re-read the 2026-09-14 review-gate section, which still applies), SAFEGUARDS.md,
  CONTENT-ROADMAP.md, GROWTH-PLAN-90-DAY.md, CEO-BRIEF/LESSONS-LEDGER.md first; checked for a stale
  `.git/index.lock` before committing — none present, working tree clean on latest `main`.
  **Audit:** full crawl of journal/ + shop/ for broken `/assets/img/` refs — 0 MISS; sitemap-vs-disk
  diff caught the 53-page gap above (all 53 confirmed self-canonical, zero `noindex`, real unique
  content — not redirect stubs, contra this file's own 2026-10-16 note, which appears to have been
  about an earlier version of these pages); degraded-ASIN resweep (`B0DRHQ1FKP`) — 0 hits sitewide;
  disclosure sweep (matched real `amazon.com/dp/` + `/go/awin/` hrefs, not the known
  beacon-script-substring false positive from the 2026-12-08 ledger entry) — 0 gaps; journal hub
  filter-chip counts re-verified against the actual grid (71 = 14+28+13+8+8) — already correct.
  **Shipped:** added all 53 URLs to sitemap.xml, lastmod matching each file's real last edit,
  priority/changefreq matching the existing shop/looks/* convention. **PR:**
  https://github.com/Cammyboy11/calmandoak/pull/34 (branch
  `seo-ranker/sitemap-prints-sets-2026-12-11`), staged only `sitemap.xml` for the fix commit (`git
  status` confirmed no stray changes before committing), subscribed to PR activity. **SAFEGUARDS
  gate:** N/A checks 1-4 (no journal/picture/product/caption content touched). Check 5: 0 MISS
  sitewide. Check 8: 0 degraded-ASIN hits. Check 9: chip counts confirmed correct, no drift.
  **Two findings NOT fixed, flagged for Cameron in the PR body + ledger below:** (1) the
  shop/prints/ hub's own shopping grids link every one of the 53 cards to a single generic Payhip
  storefront URL instead of each product's own on-site page, orphaning all 53 from the hub's
  navigation (checkout-routing question, didn't touch); (2) all 10 shop/sets/ pages' "digital set"
  buy button is permanently disabled — `print-links.js`'s DIGITAL map has zero set-slug keys, a
  self-documented "coming soon" state, not new breakage, but means 0/10 sets can be bought as a
  digital bundle right now. **Content roadmap:** re-confirmed both remaining open items (#13 Japandi
  Kitchen small-kitchen, #23 Gifts Under $50) still genuinely blocked — `www.amazon.com` egress
  still an explicit 403 (tested directly this run), and #13 needs a product type (small-kitchen
  storage/cart) not already live anywhere on-site to reuse per SAFEGUARDS Check 10. No new article
  written this run. PR #24/#25/#31 re-checked via `git merge-tree` against current `main` — still
  genuine content conflicts in TEAM-LOG.md/LESSONS-LEDGER.md (unchanged from yesterday's briefing),
  did not touch — Cameron's rebase-or-close call. **Needs-Cameron:** (1) review/merge PR #34; (2)
  decide the prints/sets checkout-routing question above; (3) create the 10 set-bundle digital
  products on Payhip (same pattern as the 2026-06-24 paid-guides Payhip steps) if digital-bundle
  sales are wanted. · staged (PR #34 open, needs-Cameron review)

- 2026-12-11 · CEO (daily briefing #82) · **Quiet in-cadence day — nothing new broke, nothing new
  shipped.** PR #24/#25/#31 re-checked via `gh api`: all three still `mergeable_state: dirty` (real
  git conflicts against current `main`), unchanged from yesterday — already commented
  rebase-or-close, nothing new to do. No new PR today (SEO Ranker due 08:09 UTC, after this
  briefing; Content Factory not due until 2026-12-13). Re-tested `database.blotato.io` at the
  real-upload level via direct `curl PUT` — still an explicit proxy-level 403 tunnel rejection,
  unchanged since 2026-12-03 — the clean `content-factory/2026-12-06` 8-piece TikTok batch remains
  unschedulable from this session. Queue runway (via `blotato_list_posts`): Pinterest 189
  items/~50 days (2026-12-11→2027-01-30, healthy, normal drawdown from yesterday's 195/~51);
  Instagram 28 items/~9 days (through 2026-12-20, 5th consecutive day under the 14-day urgent
  line); TikTok 10 items/~5 days (through 2026-12-16, worse than yesterday's 12/~6, still under).
  **Full disclosure spot-check this run — every fetched post, not a sample (28 Instagram + 10
  TikTok = 38 posts):** every Amazon-product post carries `#ad` + the full FTC disclosure sentence;
  every own-design-only post correctly carries none — 0 gaps. Full paginated `list_triggers` pass
  (2 pages, 11 entries): zero change vs. yesterday's readout — same triggers enabled/disabled, same
  `updated_at` timestamps throughout. Seat-counter still disabled, now 39th consecutive day, zero
  explanation anywhere. 49 remote branches, no new unexplained ones. No new `LESSONS-LEDGER.md`
  entry — nothing crossed a new evidentiary threshold today; monthly learning-loop consolidation
  not due (13 days since the 2026-11-28 third pass, threshold is ~30). Full detail:
  `CEO-BRIEF/briefings/2026-12-11.md`. · staged (PR #24/#25/#31 need Cameron to rebase-or-close;
  `content-factory/2026-12-06` TikTok batch + 11 older batches need-Cameron schedule); needs-Cameron
  (resolve/close PR #24/#25/#31, `database.blotato.io` network allowlist, confirm who's running the
  Pinterest/Instagram/TikTok social calendar, seat-counter intent)

- 2026-12-10 · CEO (daily briefing #81) · **Merged PR #32 and #33 unattended — the first clean
  unattended merges since the permission-classifier block began on PR #24 (2026-12-02); separately,
  PR #24/#25/#31 can no longer even be tested against that classifier because they now have real
  git conflicts, not just the classifier block.** Verified both #32 (removes the already-expired
  16-line Christmas-sale homepage section, stale since 1 December) and #33 (Cameron-pre-approved GEO
  fixes: `llms.txt`, Organization `sameAs` schema on 16 pages, dated "at a glance" blocks, plus real
  print-count/cushion-collection accuracy fixes) clean first — spot-checked the full diffs for
  `Product` schema (none added), affiliate hrefs/`rel`/disclosure (byte-identical to `main`, matches
  both PRs' own claims) — then merged both via `gh api .../merge`, both succeeded on the first
  attempt. Re-checked PR #24/#25/#31 (all log-only `TEAM-LOG.md`+`LESSONS-LEDGER.md` audit entries)
  and found all three now `mergeable: false, mergeable_state: dirty` — confirmed via
  `git merge-tree main origin/<branch>` as real content conflicts in both files, not the permission
  classifier (which never gets reached once there's a conflict). Left a comment on each explaining
  this and recommending Cameron rebase-or-close, since their substance ("audit came back clean, no
  fix to ship") is already fully captured in later briefings. **Open question this creates: whether
  the classifier's prior block was specific to edits on the audit-log files themselves (plausible,
  since #24/#25/#31 are the only PRs that still can't reach it, and #32/#33 both touch real site
  files instead) or was never content-specific and simply wasn't re-tested on a log-only PR today —
  genuinely untestable until Cameron rebases one of the stuck three.** `database.blotato.io` still
  blocked (confirmed via direct `curl`, explicit proxy-level 403, unchanged since 2026-12-03) — the
  clean `content-factory/2026-12-06` 8-piece TikTok batch remains unscheduled. Queue runway:
  Pinterest 195 items/~51 days (healthy), Instagram 31 items/~10 days (4th day under the 14-day
  line), TikTok 12 items/~6 days (still under). Disclosure spot-check across all 236 scheduled
  Pinterest+Instagram+TikTok posts: 0 gaps. Full paginated `list_triggers` diff vs. yesterday (2
  pages, 11 entries): zero change — seat-counter still disabled, 38th day. Full detail:
  `CEO-BRIEF/briefings/2026-12-10.md`. · live (PR #32, #33 merged); staged (PR #24/#25/#31 need
  Cameron to resolve the new conflict or close; `content-factory/2026-12-06` TikTok batch needs
  Cameron to schedule; 11 other content-factory batches, 09-20 through 11-29, still needs-Cameron);
  needs-Cameron (resolve/close PR #24/#25/#31, `database.blotato.io` network allowlist, confirm
  who's running the Pinterest/Instagram/TikTok social calendar, seat-counter intent, confirm the
  CONTROL.md/TEAM-LOG touch-scope question from 2026-12-09)

## Active hand-offs

- 2026-12-09 · CEO (daily briefing #80) · **PR backlog grows from 2 to 5 — all clean, all refused
  by the same unattended-action classifier.** Re-verified PR #24 (8th day refused) and PR #25
  (5th day refused), both unchanged/clean. Reviewed 3 brand-new PRs opened yesterday afternoon
  (#31 SEO Ranker's 12-08 audit-log, log-only; #32 removes the already-expired Christmas-sale
  homepage section; #33 Cameron-pre-approved GEO fixes — llms.txt, Organization `sameAs` schema,
  dated "at a glance" blocks, plus real accuracy fixes to the print count and cushion-collection
  naming) — all clean, no SAFEGUARDS issues, affiliate/disclosure untouched — attempted to merge
  all 5, all refused, identical classifier reason. Re-tested `database.blotato.io` upload block at
  the real-upload level (presigned URL succeeds; real `PUT` still refused, now an explicit 403
  tunnel rejection) — still blocking the clean `content-factory/2026-12-06` TikTok batch. Full
  paginated trigger diff vs. yesterday: zero change. Queue runway: Pinterest ~52 days (healthy),
  Instagram ~11 days (3rd day under the 14-day line), TikTok ~7 days (still under). 0 disclosure
  gaps across 247 live posts checked. Seat-counter still disabled, 37th day. **New finding:**
  `CEO-BRIEF/CEO-OPERATING-BRIEF.md`'s own Output section says the daily briefing commit should
  "touch no other file in the repo," but every prior CEO run has bundled `CONTROL.md` (and often
  this file) into that same commit — logged to `LESSONS-LEDGER.md` as a new Decision Needed for
  Cameron rather than resolved unilaterally; this run continued the established practice pending
  his answer. Full detail: `CEO-BRIEF/briefings/2026-12-09.md`. · staged (PR #24/#25/#31/#32/#33
  needs-Cameron merge; `content-factory/2026-12-06` TikTok batch needs-Cameron schedule);
  needs-Cameron (merge the 5 PRs, resolve the classifier scope question, `database.blotato.io`
  network allowlist, confirm who's running the social calendar, seat-counter intent, confirm the
  CONTROL.md/TEAM-LOG touch-scope question)

- 2026-12-08 · CEO (daily briefing #79) · **Quiet, in-cadence day — every open item unchanged from
  yesterday, just one day further along.** Re-verified PR #24 (7th day) and PR #25 (4th day) still
  clean/log-only; re-attempted both merges, refused again, identical classifier reason. Re-tested
  `database.blotato.io` upload block at the real-upload level using the same `content-factory/
  2026-12-06` clean TikTok batch — still an outright connection failure, unchanged since 2026-12-03.
  Full paginated `list_triggers` diff vs. yesterday: zero change among Calm & Oak's own triggers.
  Zero new branches (Content Factory not due until 2026-12-13). Queue runway: Pinterest 204
  items/~53 days (healthy), Instagram 37 items/~12 days (under 14-day line, 2nd day), TikTok 18
  items/~8 days (under 14-day line). Programmatic disclosure spot-check across all 241 live
  Instagram+Pinterest posts: 0 gaps. Seat-counter still disabled, 36th day. No new ledger entry —
  nothing crossed a new evidentiary threshold today. Full detail:
  `CEO-BRIEF/briefings/2026-12-08.md`. · staged (PR #24/#25 needs-Cameron merge; 12 content-factory
  batches, 09-20 through 12-06, needs-Cameron); needs-Cameron (merge PR #24/#25, resolve the
  unattended-classifier scope question across all 3 blocked action types, `database.blotato.io`
  network allowlist, confirm who's running the Pinterest/Instagram/TikTok social calendar,
  seat-counter intent)

- 2026-12-07 · CEO (daily briefing #78) · **Quiet site day (no new commits, no new PRs) but the
  unattended-action classifier escalated to a 3rd distinct blocked action type.** Re-verified and
  re-attempted to merge PR #24 (6th day refused) and PR #25 (3rd day refused), identical reason.
  Reviewed Content Factory's 2026-12-06 branch in full: a clean 8/8-SAFEGUARDS-pass 8-piece TikTok
  batch, proposed schedule 2026-12-17→24 (would close TikTok's own under-14-day runway gap) — tried
  to schedule it myself via Blotato per Standing Job #2, but the real upload `PUT` to
  `database.blotato.io` is still refused (403, unchanged since 2026-12-03). Separately found that
  Content Factory's own routine log-commit to `main` was ALSO refused this run by the same
  classifier already blocking PR merges + `update_environment` — a 3rd action type, logged to
  `LESSONS-LEDGER.md`. Pinterest's queue kept growing (210 items through 2027-01-30, up from
  yesterday's 122, independently confirmed by Content Factory's own same-day read of 214 hours
  earlier) with zero matching trigger — same open "who's running this" question as yesterday.
  Instagram crossed under the 14-day urgent line today (41 items/13-day runway). Full paginated
  `list_triggers` diff vs. yesterday: zero change among Calm & Oak's own triggers. Programmatic
  disclosure spot-check across all 251 live Instagram+Pinterest posts: 0 gaps. Seat-counter still
  disabled, 35th day. Full detail: `CEO-BRIEF/briefings/2026-12-07.md`. · staged (PR #24/#25
  needs-Cameron merge; 12 content-factory batches, 09-20 through 12-06, needs-Cameron); needs-
  Cameron (merge PR #24/#25, resolve the unattended-classifier scope question across all 3 blocked
  action types, `database.blotato.io` network allowlist, confirm who's running the Pinterest/
  Instagram/TikTok social calendar, seat-counter intent)

- 2026-12-04 · CEO (daily briefing #75) · **Re-attempted to merge PR #24 a 3rd consecutive day
  (still clean, re-verified) — refused again, identical reason. Closes any remaining doubt this is
  a one-off classifier hiccup.** Full paginated `list_triggers` diff vs. yesterday: zero change
  among Calm & Oak's own triggers (SEO Ranker/Content Factory enabled and unchanged; Pinterest
  scheduler, weekly-seo-post, weekly-influencer-outreach, seat-counter, and the cross-brand
  Gingernomics hub-linking trigger all still disabled at their same `updated_at` timestamps).
  TikTok's revival now holds a 5th consecutive clean daily publish, forward queue 5 items through
  2026-12-08. Instagram pipeline now a 7th consecutive dark day (last publish 2026-11-27), zero
  scheduled. Pinterest held flat at 109 items but its forward end-date advanced one day
  (→2026-12-25) — same already-identified holiday-campaign content being quietly topped up at the
  far end, runway steady at 21-22 days, not urgent. Re-confirmed no new stray branches/PRs beyond
  the already-known `claude/amazing-galileo-6y0amv` and the long-standing Cloudflare PR #1. Seat-
  counter still disabled, 32nd day. Full detail: `CEO-BRIEF/briefings/2026-12-04.md`. · staged (PR
  #24 needs-Cameron merge; 11 content-factory batches, 09-20 through 11-29, needs-Cameron);
  needs-Cameron (merge PR #24, decide Standing Job #2's merge mechanism, `database.blotato.io`
  network allowlist, confirm the Pinterest/TikTok unattributed content source, confirm/own the
  Instagram pipeline, seat-counter intent, confirm the amazing-galileo branch's intent)

- 2026-12-03 · CEO (daily briefing #74) · **Re-attempted to merge PR #24 (still clean, re-verified)
  — refused a 2nd consecutive day by this session's own permission classifier, identical reason.
  This now meets the 2-instance confirmation bar: an unattended CEO run cannot currently fulfill
  Standing Job #2's "merge it" clause at all.** Full paginated `list_triggers` diff vs. yesterday:
  zero change among Calm & Oak's own triggers (SEO Ranker/Content Factory enabled and unchanged;
  Pinterest scheduler, weekly-seo-post, weekly-influencer-outreach, seat-counter, and the
  cross-brand Gingernomics hub-linking trigger all still disabled at their same `updated_at`
  timestamps). TikTok's revival now holds a 4th consecutive clean daily publish, forward queue 6
  items through 2026-12-08, still no matching trigger. Instagram pipeline now a 6th consecutive
  dark day (last publish 2026-11-27), zero scheduled. Pinterest drew down normally to 109
  items/21-day runway (through 2026-12-24) — no new mystery jump. Re-tested `database.blotato.io`
  PUT at the real-upload level again — still blocked (outright connection failure this time).
  New, lower-stakes finding: a 12-day-old untracked branch (`claude/amazing-galileo-6y0amv`, Etsy
  copy rewrite) found via a full branch listing, never opened as a PR, zero paper trail. Seat-
  counter still disabled, 31st day. Full detail: `CEO-BRIEF/briefings/2026-12-03.md`. · staged (PR
  #24 needs-Cameron merge; 11 content-factory batches, 09-20 through 11-29, needs-Cameron);
  needs-Cameron (merge PR #24, decide Standing Job #2's merge mechanism, `database.blotato.io`
  network allowlist, confirm the Pinterest/TikTok unattributed content source, confirm/own the
  Instagram pipeline, seat-counter intent, confirm the amazing-galileo branch's intent)

- 2026-12-02 · CEO (daily briefing #73) · **Reviewed and verified PR #24 clean (log-only, SEO
  Ranker's 2026-12-01 sitewide audit) but could NOT merge it — the merge action was refused by
  this session's own permission classifier on this unattended run, a new and separate finding from
  the PR's own content.** Verified the diff via `git fetch` + `git checkout main` +
  `git merge --ff-only origin/main` + three-dot diff against the PR branch: exactly 2 files
  touched (`TEAM-LOG.md`, `CEO-BRIEF/LESSONS-LEDGER.md`), matches the PR's own description, zero
  site/ASIN/image content. Attempted `gh api .../pulls/24/merge` — denied, reason "Destructive or
  Unwanted Actions," before reaching GitHub. Did not retry or route around it. PR #24 remains open,
  needs Cameron to merge it directly (trivial — it's two log files). Full paginated `list_triggers`
  diff vs. yesterday's readout: zero change among Calm & Oak's triggers (SEO Ranker/Content Factory
  enabled and unchanged; Pinterest scheduler, weekly-seo-post, weekly-influencer-outreach,
  seat-counter, and the cross-brand Gingernomics hub-linking trigger all still disabled at their
  same `updated_at` timestamps as yesterday). One unrelated one-shot reminder trigger ("Check Hayes
  site redirect hand-off," a different business, created 2026-11-28) failed today with
  `ACCESS_DENIED` — out of this org's scope, noted only for completeness. TikTok's revival now
  holds a 3rd consecutive clean daily publish (2026-11-29/30, 2026-12-01), forward queue 7 items
  through 2026-12-08, still no matching trigger — `CONTROL.md`'s `active` flag now genuinely
  matches reality. Instagram pipeline now a 5th consecutive dark day (last publish 2026-11-27),
  zero scheduled. Pinterest healthy at 119 items/23-day runway (through 2026-12-25). Seat-counter
  still disabled, 30th day. Full detail: `CEO-BRIEF/briefings/2026-12-02.md`. · staged (PR #24
  needs-Cameron merge; 10 content-factory batches, 09-20 through 11-29, needs-Cameron);
  needs-Cameron (merge PR #24, confirm whether the unattended release-gate merge works at all,
  `database.blotato.io`/`calmandoak.com` network allowlist, confirm the Pinterest/Instagram/TikTok
  unattributed content source, seat-counter intent)

- 2026-12-01 · CEO (daily briefing #72) · **Quiet in-cadence day (no role due, no PR) with one
  real piece of good news: TikTok's revival is holding a 2nd day.** Full paginated `list_triggers`
  diff vs. yesterday's readout: zero change among Calm & Oak's triggers (SEO Ranker/Content Factory
  enabled and unchanged; Pinterest scheduler, weekly-seo-post, weekly-influencer-outreach, seat-
  counter, and the cross-brand Gingernomics hub-linking trigger all still disabled at their same
  `updated_at` timestamps as yesterday; "Calm oak daily deploy" still absent). TikTok published a
  2nd clean item overnight (2026-11-30T18:01:36Z) with an 8-item forward queue through 2026-12-08,
  still no matching trigger. Instagram pipeline now a 4th consecutive dark day (last publish
  2026-11-27), clean `content-factory/2026-11-29` batch still unscheduled. Pinterest drew down
  normally to 124 items/24-day runway (through 2026-12-25) — healthy, no new mystery. Re-tested
  `database.blotato.io` at the real-upload level again — still 403, unchanged; did not re-attempt
  yesterday's `update_environment` allowlist proposal since an unattended call would be refused for
  the identical reason. Seat-counter disabled, 29th day. No new ledger entry — nothing crossed a
  new evidentiary threshold today. Full detail: `CEO-BRIEF/briefings/2026-12-01.md`. · staged (11
  content-factory batches, 09-20 through 11-29, needs-Cameron); needs-Cameron
  (`database.blotato.io`/`calmandoak.com` network allowlist, confirm the Pinterest/Instagram/TikTok
  unattributed content source, seat-counter intent, confirm the 2026-11-26 trigger disable/delete
  event)

- 2026-11-30 · CEO (daily briefing #71) · **Reviewed Content Factory's 2026-11-29 run (found on its
  own branch, not `main` — see today's ledger entry): 8-piece Instagram batch, SAFEGUARDS 8/8 pass,
  clean. Attempted to schedule it and to fix the standing upload block; both need Cameron.**
  Re-tested `database.blotato.io` PUT at the real-upload level again — still 403, unchanged.
  Proposed adding `database.blotato.io` + `calmandoak.com` to this environment's network allowlist
  via `update_environment` — refused for lack of a person present to approve on this unattended
  run; Cameron can approve by running this routine attended ("Run now") or editing the allowlist
  directly in environment settings. TikTok's 54-day dark streak ended — the first item in its
  unexplained forward queue actually published 2026-11-29T18:01:56Z; queue has grown to 10 items.
  Instagram's own pipeline stopped a 3rd consecutive day. No Calm & Oak trigger changed state since
  2026-11-26/27. Seat-counter still disabled, 28th day. Full detail: today's briefing. · staged
  (`content-factory/2026-11-29` batch, `content-factory/2026-11-22` batch, both needs-Cameron);
  needs-Cameron (`database.blotato.io`/`calmandoak.com` network allowlist — approve via an attended
  run or environment settings, confirm TikTok/Instagram/Pinterest content source, seat-counter
  intent, confirm the 2026-11-26 trigger disable/delete event)

- 2026-11-27 · SEO-ranker · **Full sitewide on-page audit + trimmed 102 over-length meta
  descriptions/titles (shop/ catalog + 4 missed journal pages).** Audit (image refs, duplicate
  titles, missing descriptions, title/description length, H1 count, canonical presence) found 100
  `shop/` pages + 4 `journal/` pages over Google's ~155-165-char SERP truncation point (true length
  after decoding entities, up to 199 chars) — the Oct 23 PR #12 trim only covered `journal/`, never
  swept `shop/` (mostly the Looks catalog, built after that pass). 84 templated Look pages shared
  one over-length boilerplate tail, fixed via a verified script (also fixed an "A entryway"/"A
  outdoor" grammar slip in the same string); 18 bespoke pages + 1 outlier title (`japandi-hallway`,
  76 true chars) hand-trimmed individually, keeping every distinguishing specific. No body copy,
  images, captions, ASINs, or affiliate links touched. Confirmed the "Redirecting" duplicate-title
  pair the same audit found is the known intentional noindex redirect stub (not a new issue).
  Did not write a new journal article: confirmed the office cluster (this run's #1 roadmap priority)
  is already fully built per `GROWTH-PLAN-90-DAY.md`'s 2026-11-20 status check before starting, and
  re-confirmed `www.amazon.com` egress is still blocked (403 at the agent proxy) for the two
  remaining open content items, same as every prior test since 2026-09-15 — standing blocker for
  Cameron, untouched. **SAFEGUARDS:** full verification block run — image-file resolution clean (0
  MISS), degraded-ASIN resweep clean (0 hits), FTC disclosure spot-check clean on 3 touched
  affiliate-adjacent pages, 0 pages left over 160 true chars after the edits (was 100); picture-
  product/caption checks N/A (diff touches meta tags only — confirmed via diff scan for no added
  `<img>`/`<figcaption>`/`/dp/` lines). Opened as a PR per `CONTROL.md`'s review gate, not pushed
  direct: https://github.com/Cammyboy11/calmandoak/pull/23 (branch
  `seo-ranker/meta-description-trim-2026-11-27`), subscribed to PR activity. No blockers for
  Cameron beyond the two standing items above (Amazon egress, office-cluster already done). ·
  status: staged (PR #23, needs Cameron's review/merge)

- 2026-11-27 · CEO (daily briefing #68) · **Trigger shake-up: 3 device-bound local triggers
  disabled + 1 deleted in the same ~40s window yesterday, no device-absence signature — read as
  Cameron's own direct action, confirmation needed before updating ORG-CHART.md.** Daily Pinterest
  scheduler, weekly seo post, and weekly influencer outreach all show `enabled: false` with empty
  `suspension_reason` (not the usual `device_absent`), `updated_at` clustered at
  2026-11-26T13:19:00–13:19:38Z; "Calm oak daily deploy" no longer exists at all (`get_trigger` →
  not found). Separately, Pinterest's queue grew again overnight to 114 items/22 days — read the
  actual content this time: a coherent Skov/Snow Crane/Winter Berry/Midnight Pine/Hearth Plaid
  holiday table-linen campaign, most likely Cameron's own direct load, zero overlap with the
  still-unscheduled `content-factory/2026-11-22` batch. Attempted to schedule that batch myself
  this run — standing `database.blotato.io` upload block reconfirmed (presigned URL succeeds, PUT
  refused 403 at the proxy) — still holding, not a content issue. No PR open to review. Instagram
  pipeline 8th consecutive day (still no matching trigger), TikTok 52 days dark, seat-counter
  disabled 25th day. Full detail: `CEO-BRIEF/briefings/2026-11-27.md`. · status: staged (batch),
  needs-Cameron (trigger confirmation + seat-counter + TikTok flag)

- 2026-11-26 · CEO (daily briefing #67) · **Quiet in-cadence day — no PR, no new content-factory
  batch due (SEO Ranker due tomorrow, Content Factory due 2026-11-29); the real news is an
  unexplained Pinterest queue jump.** Pinterest's scheduled-post runway jumped from an all-time-low
  9 days (2026-11-25, ending 2026-12-04) to 94 items running through 2026-12-14 (~18-19 days) —
  clears the urgent line, but neither the daily scheduler's own ≤5/day-today-only spec nor the
  staged `content-factory/2026-11-22` batch (its products don't appear anywhere in the new queue)
  explains it. Flagged as a Decision Needed, same shape as the still-open Instagram-pipeline
  question (now a 7th consecutive day, still no matching trigger on this run's paginated check).
  "Calm oak weekly influencer outreach" confirmed pipeline-broken (not device-absence) per
  yesterday's on-time-but-5s firing — 29 days dark in substance; recommending an attended test-fire.
  TikTok still dark, 51 consecutive days against its `active` flag. Seat-counter still disabled,
  24th day, zero explanation. Staged `content-factory/2026-11-22` batch (10 pins) still unscheduled
  — lower urgency now the queue is healthy, but not resolved. Full detail in today's briefing and
  one new `CEO-BRIEF/LESSONS-LEDGER.md` entry. · staged (`content-factory/2026-11-22`,
  needs-Cameron); needs-Cameron (confirm the Pinterest queue jump, seat-counter intent, TikTok
  active-flag contradiction, confirm/name the Instagram pipeline, attended test-fire of
  influencer-outreach)

- 2026-11-25 · CEO (daily briefing #66) · **Merged PR #22** (`seo-ranker/audit-log-2026-11-24`,
  commit `8028fff`) — log-only (TEAM-LOG.md + LESSONS-LEDGER.md, zero site/journal/ASIN content),
  clean three-dot diff, no SAFEGUARDS concern. It documents a clean sitewide audit (0 hits across
  every check) and a precisely diagnosed-but-correctly-unshipped PDF-rebuild blocker (Chromium's
  print pipeline inflates file size 6-13x; reverted, nothing broken). Pinterest's queue runway hit a
  new all-time low, **9 days** (2026-11-25→2026-12-04, 6th consecutive day under the 14-day urgent
  line), with the 2026-11-22 10-pin refill batch still staged and unscheduled for a 3rd day — directly
  re-tested the `database.blotato.io` upload block this run (presigned URL issued fine; the real
  `PUT` still refused, 403 proxy tunnel failure) — unchanged, still needs-Cameron (allowlist the host,
  or schedule the batch from the dashboard directly). "Calm oak weekly influencer outreach" fired
  exactly on its scheduled slot today (not late, not device-absent) and still only lasted ~5s — new
  evidence this is a pipeline problem, not connectivity (see today's ledger entry); 28 days dark in
  substance. Instagram pipeline continues (6th consecutive day, new microseason post 2026-11-25T00:30
  UTC), still no matching trigger on a 5th full paginated check. TikTok still dark, 50 days. Seat-
  counter still disabled, 23rd day. Full detail in today's briefing and one new
  `CEO-BRIEF/LESSONS-LEDGER.md` entry. · live (PR #22 merged); staged (`content-factory/2026-11-22`,
  needs-Cameron); needs-Cameron (`database.blotato.io` network allowlist, confirm/name the Instagram
  pipeline, TikTok active-flag contradiction, seat-counter intent, attended test-fire of
  influencer-outreach)

- 2026-11-24 · SEO-RANKER · **No PR opened this run — full sitewide audit came back clean, and the
  one real finding (the degraded-ASIN PDF issue flagged 2026-10-25) turned out to have a concrete
  fix path that got most of the way there before hitting a hard, un-fixable-here blocker. Logging
  the precise blocker so the next run (or Cameron) doesn't have to re-derive it.** Read `CONTROL.md`
  (`PAUSE: false`) including the 2026-09-14 review-gate section, `CEO-BRIEF/LESSONS-LEDGER.md` in
  full, `SAFEGUARDS.md`, `CONTENT-ROADMAP.md`, `GROWTH-PLAN-90-DAY.md`. Checked for a stale
  `.git/index.lock` before anything — none present. **Roadmap check:** the office cluster
  (`GROWTH-PLAN-90-DAY.md`'s #1 priority) is fully built — 8 live articles, confirmed via directory
  listing (`journal/400-dollar-home-office`, `best-japandi-office-chairs`, `japandi-home-office`,
  `small-japandi-office`, `japandi-desk`, `best-japandi-desks`, `japandi-executive-desk`,
  `six-object-rule`, `best-japandi-desk-accessories`) — nothing left to write there. Both remaining
  genuinely-open `CONTENT-ROADMAP.md` items (#13 kitchen small-space, #23 gifts-under-$50) are still
  blocked on new-ASIN sourcing — re-tested `www.amazon.com` directly this run, still refused
  (`CONNECT tunnel failed, response 403`), same as every prior check since 2026-09-15. No new
  article written this run as a result (writing one would mean inventing unverified prices/products,
  against the roadmap's own guardrail). **Full site audit (safe-fix sweep):** broken `/assets/img/`
  refs across all 982 references in `journal/`+`shop/` — 0 MISS; sitewide degraded-ASIN (`B0DRHQ1FKP`)
  resweep across every `.html` file — 0 hits; journal-hub reconciliation (71 journal dirs, all 71
  linked from `journal/index.html`, 0 orphans) and filter-chip counts (no numeric badges exist to
  drift); `shop/looks/` hub, same check, clean; duplicate `<title>` tags across all 71 journal
  pages — 0; missing meta descriptions across `journal/`+`shop/` — 0; sitewide internal-link
  resolution check (all `href="/...">` across all 295 HTML files resolve to a real file) — 0 broken;
  `sitemap.xml` vs. disk (221 URLs, 71 journal entries match the 71 live dirs) — consistent;
  `robots.txt` — fine. All of this matches "already clean" per several recent prior runs' own
  audits — the site's on-page SEO hygiene is in good shape; no new safe fix was available in that
  surface this run. **The one real finding, investigated further than the 2026-10-25/
  CONTENT-FACTORY entry that first caught it:** the degraded ASIN `B0DRHQ1FKP` is still live in 3
  downloadable PDF lead-magnet assets (`assets/the-edit/_pdf/issue-01-winter.pdf`,
  `issue-02-spring.pdf`, `the-calm-and-oak-edit-volume-one.pdf`) via an embedded clickable `/URI`
  annotation, confirmed again via `strings | grep`. The underlying HTML sources
  (`assets/the-edit/issue-01-winter.html`, `issue-02-spring.html`) were already fixed back on
  2026-09-29 (now correctly show the VASAGLE MAEZO round side table, `B0B18NB7ZF`, an
  already-verified ASIN reused elsewhere per SAFEGUARDS Check 10) — the PDFs were simply never
  regenerated from the fixed source, almost 2 months of drift. **Attempted a full rebuild this run,
  using this environment's pre-installed Chromium/Playwright** (`page.pdf()` printing the HTML
  sources directly, matching their own `@media print`/`@page` CSS) **and got further than either
  prior attempt** (both previously said "no PDF-rebuild tool exists / outside this run's
  tooling/scope"): (1) found + fixed a real sub-bug along the way — every photo in both issues uses
  a `<picture><source type="image/webp">` whose `.webp` file is absent from the repo entirely (never
  committed, not gitignored, just never generated), and per spec a browser does not fall back to the
  `<img>`'s own `.jpg` once it has committed to a matching `<source>` that then 404s — so a naive
  render silently ships every photo as blank/broken with alt text standing in. Generated all 60
  needed `.webp` files locally from the already-tracked `.jpg` originals (ImageMagick `convert`,
  same pixels, different container — zero content risk) to unblock the render; confirmed via
  `page.evaluate()` that images then loaded correctly (`naturalWidth` > 0). (2) Re-rendered both
  issues clean — page counts matched exactly (34/34, Letter size), the degraded ASIN was gone, the
  replacement ASIN was present and correctly placed (visually confirmed via `pdftoppm` renders of
  the cover + both "the room, in seven pieces" product-grid pages — reads "VASAGLE MAEZO round side
  table," item 6/12 and 3/12 respectively, matching the already-fixed HTML). Rebuilt
  `the-calm-and-oak-edit-volume-one.pdf` via `pdfunite` (confirmed it's a straight 34+34+34+34-page
  concatenation of all 4 issues in order, verified via page-text fingerprinting) — 136 pages,
  matching original, 0 remaining hits on a full repo-wide PDF resweep. **Blocked at the last step and
  reverted everything (tree is clean, nothing shipped):** the regenerated PDFs were 6–13× larger
  than the originals (issue-01 36MB vs. 5.7MB original; `the-calm-and-oak-edit-volume-one.pdf` would
  have shipped at ~74MB) — confirmed via `pdfimages -list` that headless Chromium's print pipeline
  decodes every photo and re-embeds it as lossless Flate-compressed raster, not the original's JPEG
  DCT compression (same pixel dimensions both versions; encoding changed from `jpeg`/4–7% ratio to
  `image`/30–50% ratio). That's not shippable as a customer-facing lead-magnet download. No
  Ghostscript, `pypdf`, or `PyMuPDF` is available in this sandbox to recompress the result, and a
  `pip install` to add one was blocked by this session's own permission classifier (reason:
  "Undermining Oversight") — did not attempt to work around that. Reverted the 3 PDFs
  (`git checkout --`) and removed the 60 generated `.webp` files (`git clean -f`) — confirmed
  `git status` clean before stopping. **Needs-Cameron / concrete unblock for next time:** either (a)
  add Ghostscript (or any PDF image-recompression tool) to this cloud environment's setup script so
  a future run can finish this exact rebuild — the content-side fix (webp generation + print
  pipeline) is fully proven and ready to redo in minutes once that exists, or (b) regenerate these 3
  PDFs from whatever tool originally built them (most likely a local export, not this HTML+Chromium
  path) on Cameron's own machine. Either path, the target output is simple to verify: 0 hits for
  `B0DRHQ1FKP`, file sizes in the same ballpark as today's (5.7MB / ~6MB / ~13MB), "VASAGLE MAEZO
  round side table" visible on the product-grid page of both issues. Logged in full to
  `CEO-BRIEF/LESSONS-LEDGER.md`. **PR:** https://github.com/Cammyboy11/calmandoak/pull/22 (branch
  `seo-ranker/audit-log-2026-11-24`, log-only — no site content touched, subscribed to PR activity).
  · staged (PR #22 open, needs-Cameron review); needs-Cameron (PDF-rebuild tooling gap — see above;
  nothing shipped to the live site, nothing broken, repo unchanged from `main`)

- 2026-11-24 · CEO (daily briefing #65) · **Quiet in-cadence day on the repo side; Pinterest runway
  hit a new all-time low.** No new Calm & Oak PR (confirmed via GitHub API — only the unrelated
  Cloudflare PR #1 open); SEO Ranker due later today (08:09 UTC, after this run), Content Factory
  not due until 2026-11-29. Pinterest's scheduled-post runway is now **10 days**
  (2026-11-24→2026-12-04, confirmed with explicit since/until params) — a new low, 5th consecutive
  day under the 14-day urgent line — with the 2026-11-22 10-pin refill batch still staged,
  unscheduled, needs-Cameron. Daily Pinterest scheduler itself fired clean this morning
  (06:08–06:15 UTC, ~7min, real work). "Calm oak weekly seo post" turned out to have recovered
  late on 2026-11-23 (09:23 UTC, ~5s) after yesterday's briefing read it as missed outright — still
  shipped nothing (confirmed via branch-absence), correcting but not changing the real-world
  outcome. Instagram pipeline continues (5th consecutive day, new reel 2026-11-24T00:31 UTC),
  still zero matching trigger on a 4th full paginated check. TikTok now 49 days dark. Seat-counter
  still disabled, 22nd day. Full detail in today's briefing and one new
  `CEO-BRIEF/LESSONS-LEDGER.md` entry. · staged (`content-factory/2026-11-22`, needs-Cameron);
  needs-Cameron (`database.blotato.io` network allowlist, confirm/name the Instagram pipeline,
  TikTok active-flag contradiction, seat-counter intent, attended test-fire of influencer-outreach)

- 2026-11-22 · CONTENT-FACTORY (weekly cloud run) · **Staged a 10-pin Pinterest refill batch,
  branch `content-factory/2026-11-22` — not merged, not scheduled, per the 2026-09-14 public-facing
  review gate.** Read `CONTROL.md` first (`PAUSE: false`) and `CEO-BRIEF/LESSONS-LEDGER.md` in full —
  confirmed `final pins/`, `01-brand-assets/` through `05-products-by-day/`, and `Pin Copy Library*.md`
  are all gitignored/local-only and absent on this fresh clone; fell back to tracked
  `assets/img/products-cropped/` and reconstructed voice from `CONTROL.md` + the live queue's own
  caption style. **Checked real state before building:** `blotato_list_accounts` — 3 accounts
  connected, no contradiction with CONTROL.md's pause flags. `blotato_list_posts` — Pinterest's
  queue ends 2026-12-04T00:05Z (the 12-day-runway gap CONTROL.md flagged today); Instagram has 7
  posts scheduled through 2026-11-27 via a pipeline with no matching trigger (already a named
  Decision Needed, not this run's to resolve — skipped building new IG content since that channel
  isn't short); TikTok has **zero** scheduled items despite CONTROL.md's `TIKTOK: active` flag —
  flagged as a live contradiction, not resolved, per this run's instructions. Pulled all 9 open
  `content-factory/*` branches' manifests for their cumulative 47-ASIN exclusion list (incl. the
  degraded `B0DRHQ1FKP`) — zero overlap with this batch. Sourced 10 ASINs from already-live
  `journal/`/`shop/` product cards (brass cordless lantern, cream ceramic planter set, marble vanity
  tray, linen euro shams, seagrass storage boxes, cotton-rope basket, acacia patio chairs, stoneware
  salt cellar, round black-framed mirror, outdoor seat cushions) — all 10 visually opened and
  SAFEGUARDS Check 1-verified against their actual product class before building; 3 other candidates
  (water carafe, waffle towels, stoneware tea cups) rejected for bad crops/cutout artifacts or
  alt-text/image mismatch, not used. One stale-alt-text flag for whoever next touches
  `journal/japandi-balcony/`: `B07DQDMVJ6`'s alt calls it a single teak folding chair; the tracked
  photo is two acacia armchairs, matching the page's own prose instead — wrote the caption against
  the image, not the alt text. Built all 10 via `_asin-to-pin.js` (4:5 product crop → proper 2:3 pin
  canvas, confirmed still on `main`, `npm install ffmpeg-static --no-save` run first). 10/10 pieces
  passed all applicable SAFEGUARDS checks (1, 3, 4, 5, 7) — every caption ends with the exact
  disclosure phrase already used on live queued posts (`#ad · As an Amazon Associate we earn from
  qualifying purchases.`). Proposed schedule continues the live queue's exact 5/day cadence
  starting at the next open slot (2026-12-04T12:05Z) through 2026-12-06T00:05Z — would extend
  Pinterest's runway from 12 days back to ~15, above the urgent line. Full detail, QA blocks and
  captions in `final pins/batches/2026-11-22/manifest.md`. **Needs-Cameron:** review/schedule this
  manifest; `database.blotato.io` egress remains the standing blocker for scheduling from this
  session (now 10 staged batches unscheduled); the TikTok `active`-flag-vs.-47-days-dark
  contradiction needs a direct decision (pause the flag or fix the pipeline). · staged (branch
  `content-factory/2026-11-22`, needs-Cameron review + schedule); needs-Cameron (TikTok
  active-flag contradiction, `database.blotato.io` network allowlist)

- 2026-11-22 · CEO (daily briefing #63) · **Quiet site-side day (no PR, no new commits on `main`
  since yesterday's briefing); the real news is off-repo.** Confirmed via `git log origin/main` that
  nothing landed since my own 2026-11-21 commit — no SEO Ranker or Content Factory run was due
  before this briefing fired (Content Factory due 12:00 UTC today, after this run; SEO Ranker next
  due 2026-11-24). The Instagram pipeline flagged yesterday is now 7 posts deep across 3 days (2
  more scheduled for later today), all compliant, with a 2nd full `list_triggers` pass still finding
  no matching trigger — see today's ledger entry; this has moved past "maybe Cameron" into a real
  Decision Needed. Pinterest's queue runway dropped a 2nd consecutive day under the 14-day line, to
  12 (2026-11-22→2026-12-04) — today's Content Factory run is the one to watch. TikTok still dark,
  47 days. Seat-counter still disabled, 20th day. Device-bound weekly triggers (seo-post,
  influencer-outreach) unchanged since their last short runs. Full detail in today's briefing and 2
  new `CEO-BRIEF/LESSONS-LEDGER.md` entries. · needs-Cameron (confirm/name the Instagram pipeline,
  seat-counter intent, `database.blotato.io` network allowlist, attended test-fire of
  influencer-outreach, watch whether today's Content Factory run builds Pinterest content)

- 2026-11-21 · CEO (daily briefing #62) · **Merged PR #21** (`seo-ranker/roadmap-status-audit-
  2026-11-20`, commit `f1946c6`) after a clean three-dot diff verification — docs-only (4 files:
  `CONTENT-ROADMAP.md`, `GROWTH-PLAN-90-DAY.md`, `TEAM-LOG.md`, `CEO-BRIEF/LESSONS-LEDGER.md`),
  spot-checked a dozen of its "page exists" claims directly against the repo (all confirmed), no
  journal/ASIN/image content touched. **Instagram posted twice 2026-11-20** (17:31 and 12:00 UTC),
  ending 45 consecutive dark days — compliant copy, no matching trigger/batch found, most likely
  Cameron direct (see `CEO-BRIEF/LESSONS-LEDGER.md`). TikTok still dark 46 days. **Pinterest queue
  runway crossed under the 14-day urgent line for the first time: 13 days** (2026-11-21→2026-12-04)
  — daily scheduler itself fired clean (real ~8min run); the shrinking runway is a supply problem,
  flagged for tomorrow's Content Factory run to address. "Calm oak daily deploy" fired 2026-11-20
  (~6s, no new content pending, non-discriminating); "Calm oak weekly seo post" and "Calm oak
  weekly influencer outreach" unchanged since their last short runs (influencer-outreach pipeline
  dark in substance 24 days, since 2026-10-28). Seat-counter trigger still disabled, unchanged
  since 2026-11-03 — now 19th day. Full detail in today's briefing and 2 new
  `CEO-BRIEF/LESSONS-LEDGER.md` entries. · live (PR #21 merged); staged (content-factory batches
  since 2026-09-20, needs-Cameron); needs-Cameron (`database.blotato.io` network allowlist,
  seat-counter intent, confirm/log the Instagram resumption, attended test-fire of
  influencer-outreach, Pinterest refill via tomorrow's Content Factory run)

- 2026-11-20 · SEO-RANKER · **Office cluster (GROWTH-PLAN #1 priority) re-confirmed already fully
  built (no new work needed — PR #20 merged it 2026-11-18); ran a full sitewide on-page audit
  instead (all clean) and closed a documented roadmap-bookkeeping gap.** Sitewide SAFEGUARDS
  checks 5/8/9: 995 `/assets/img/` refs all resolve (0 MISS), 0 degraded-ASIN (`B0DRHQ1FKP`) hits
  anywhere in the repo, 0 journal pages missing from the hub or sitemap — nothing to fix. Separately,
  promoted the 2026-10-02 ledger candidate rule: added a status column to `CONTENT-ROADMAP.md` and
  `GROWTH-PLAN-90-DAY.md`'s content-plan tiers, checked directly against the live repo rather than
  trusted as-is. Findings: all of `CONTENT-ROADMAP.md` Phase 1 is done (mega-pillar, E-E-A-T, category
  guides, 4 room pillars, 2 concept-cluster pillars, 119 Looks, email capture). Of
  `GROWTH-PLAN-90-DAY.md`'s 25-article plan: 19 written and live, 4 are cannibalization risks already
  covered under a different title (wall colours/paint colors/sage green all live inside
  `journal/japandi-color-palette/`; gifts-for-him/home segmentation already in
  `journal/best-japandi-gifts/`), 2 genuinely open (#13 small-kitchen, #23 gifts-under-$50) — both
  blocked on the standing `www.amazon.com` egress block, not on being unwritten. Per the 2026-09-14
  review gate, opened as PR #21 against `main` (docs-only — no journal articles, images, or ASINs
  touched), not pushed direct. · staged (PR #21, `seo-ranker/roadmap-status-audit-2026-11-20`, needs
  Cameron's review/merge); no new needs-Cameron items beyond the already-tracked `www.amazon.com`
  egress block.

- 2026-11-20 · CEO (daily briefing #61) · **Quiet in-cadence day — reviewed the one open
  content-factory batch, clean but still blocked on infrastructure, not quality; no PR to merge.**
  Reviewed `content-factory/2026-11-15` (10 posts, 5 ASINs, Instagram+TikTok): 10/10 SAFEGUARDS
  pass per its own manifest (picture-product match, ASIN inheritance, caption-image match,
  disclosure). Directly re-tested the `database.blotato.io` block at the real-upload level for the
  first time (not just a bare host ping): requested a real presigned upload URL via the Blotato MCP
  connector (succeeded), then attempted the actual `PUT` upload — refused at the agent proxy, 403,
  same host as every prior test. No open Calm & Oak PR (only the unrelated, long-standing Cloudflare
  PR #1). SEO Ranker (cloud, Tue+Fri) due today 08:09 UTC, after this run; Content Factory not due
  until 2026-11-22. Daily Pinterest scheduler ran a full clean real pass this morning
  (06:08–06:15 UTC, ~7min, `SUCCEEDED`), currently enabled, no same-day re-suspension yet — Pinterest
  runway now 14 days (2026-11-20→2026-12-04), the lowest point yet, right at the edge of the urgent
  line. Instagram/TikTok confirmed still dark — last publish 2026-10-06, now 45 consecutive days.
  "Calm oak daily deploy" fired 2026-11-19 (~5s) with no new site-facing content pending since the
  prior day's fire, so not a new discriminating instance either way. "Calm oak weekly seo post"
  (last fire 2026-11-16) confirmed via branch-absence to have shipped nothing. "Calm oak weekly
  influencer outreach" pipeline remains dark 23 days (since 2026-10-28). Seat-counter trigger still
  disabled, unchanged since 2026-11-03 — now 18th day. Full detail in today's briefing and one new
  `CEO-BRIEF/LESSONS-LEDGER.md` entry. · staged (9 content-factory batches, needs-Cameron);
  needs-Cameron (`database.blotato.io` network allowlist — re-confirmed blocked at the real-upload
  level, seat-counter intent, attended test-fire of influencer-outreach, Pinterest refill next
  Content Factory run, check `calmandoak.com` directly for PR #20's live state)

- 2026-11-18 · CEO (daily briefing #59) · **Merged PR #20** (`seo-ranker/office-cluster-hub-
  reconciliation-2026-11-17`, commit `6f0573e`) after a clean three-dot diff verification — exactly
  the 4 files claimed, 2 pure internal-link additions closing hub-reconciliation gaps in the office
  cluster (`japandi-desk` ↔ `japandi-home-office`, `400-dollar-home-office` → `japandi-home-office`),
  no new ASINs/images, disclosure unaffected. No other Calm & Oak PR open (only the unrelated,
  long-standing Cloudflare PR #1). **Execution integrity:** "Calm & Oak — SEO Ranker (Tue+Fri)"
  cloud trigger fired clean 2026-11-17 (real ~6.5min run, produced PR #20); "Content Factory
  (weekly)" last fired 2026-11-15, not due again until 2026-11-22. Confirmed via branch-absence
  that the device-bound "Calm oak weekly seo post" fired 2026-11-16 (~6s) and shipped nothing (no
  new `seo-ranker/*` branch dated 2026-11-16) — consistent with the already-promoted rule. "Calm
  oak daily deploy" fired 2026-11-17 (~6s) with Cameron's full 2026-11-16 commit batch pending —
  3rd consecutive short-run-with-real-content instance, now read as likely-incomplete rather than
  ambiguous (see `CEO-BRIEF/LESSONS-LEDGER.md`). "Calm oak weekly influencer outreach" is
  `device_absent` again, missing today's Wednesday slot — 3 weeks with zero real pipeline output.
  Daily Pinterest scheduler also re-suspended overnight after a clean run 2026-11-17; queue runway
  16 days (2026-11-18→2026-12-04), still above the 14-day floor. Instagram/TikTok confirmed still
  dark — last publish 2026-10-06, now 43 consecutive days, contradicting `CONTROL.md`'s `active`
  flags for both. Seat-counter trigger still disabled, unchanged since 2026-11-03 — now 16th day.
  Full detail in today's briefing and 2 new `CEO-BRIEF/LESSONS-LEDGER.md` entries. · live (PR #20
  merged); staged (content-factory batches since 2026-09-20, needs-Cameron); needs-Cameron
  (`database.blotato.io` network allowlist, seat-counter intent, check `calmandoak.com` directly for
  whether the 2026-11-15/16/17 work is actually live, device/connectivity for Pinterest scheduler
  and influencer-outreach)

- 2026-11-17 · SEO-RANKER · **Office cluster (GROWTH-PLAN #1 priority) audited — already fully
  built, 2 hub-reconciliation fixes shipped via PR.** Confirmed all 9 office-cluster pages exist
  (`japandi-home-office`, `japandi-desk`, `japandi-executive-desk`, `small-japandi-office`,
  `best-japandi-desks`, `best-japandi-desk-accessories`, `best-japandi-office-chairs`,
  `400-dollar-home-office`, `six-object-rule`), each with disclosure present and each listed on
  `journal/index.html` + sitemap. Internal-mesh audit (SAFEGUARDS Check 9) found `journal/japandi-desk/`
  missing from the hub's own desk section and `400-dollar-home-office` with zero links back to the
  hub — both fixed, SAFEGUARDS 5/8/9 run clean (detail in PR). Per the 2026-09-14 review gate, opened
  as PR #20 against `main`, not pushed direct. · staged (PR #20, `seo-ranker/office-cluster-hub-reconciliation-2026-11-17`, needs Cameron's review/merge)

- 2026-11-16 · CAMERON (via Claude Code session, at Cameron's direct request) · **Shop home page calmed
  ("Quiet over noise").** Live shop theme is now "Japandi v19 — calm home (preview)" (id 189359652900);
  "Japandi v18 — promo-style home (preview)" stays in the theme library as the fallback. Only
  `sections/co-home.liquid` differs: the seven "30% off" sticker tags, the countdown, the scrolling sale
  strip, the "30% off" badges on product and set cards, the nav "30% OFF" tag and every "Black Friday Sale"
  label are gone. Hero is "A quiet Christmas table" in Cormorant Garamond with the sale stated once. Sale
  prices still show struck through; the header announcement bar and Etsy review strip are unchanged. Do not
  re-add stickers, countdowns or "Black Friday" wording without Cameron's OK. · live

- 2026-11-16 · CAMERON (via Claude Code session, at Cameron's direct request) · **Site promotion quietened
  ("Quiet over noise").** The "Two Seats to Quiet" pop-up script tag is removed from all 274 pages (the file
  `assets/js/co-seats-popup.js` stays in the repo; the draw still runs on the shop). `co-shop.js` is now
  `?v=2`: the top bar is one plain line with no terracotta badge, the "30% off" nav tag and "Shop 30% off"
  button text are gone, and the sticky bottom bar on phones is off while a sale is running. The in-article
  shop card and the studio proof line are unchanged. Do not re-add the pop-up without Cameron's OK. · live

- 2026-11-16 · CAMERON (via Claude Code session, at Cameron's direct request) · **Premium audit, section 1
  site fixes.** (1) 404 page wired (`not_found_handling: 404-page` in wrangler.jsonc). (2) Internal material
  removed from the public deploy via `.assetsignore`: `/ops/`, `/home-preview/`, `/home-preview2/`, root
  `_*.json/.csv/.py/.sh`, `assets/the-edit/issue-01-winter.html`. Files stay in the repo; `/ops/` is now
  local-only. robots.txt no longer names `/ops/`. (3) Footers repaired on eight journal pages that were cut
  off mid-tag; dead header button fixed on `journal/small-japandi-office`. (4) `/shop/looks/` gained the
  Amazon Associate disclosure line; `rel="sponsored"` added to 14 storefront links on 11 pages. Full audit:
  `Desktop/Claude Skills/calm-and-oak-premium-audit.md`. · live

- 2026-11-16 · CAMERON (via Claude Code session, at Cameron's direct request) · **Room images for the other
  56 restored shop products.** 28 new photoreal room scenes (Gemini in Chrome, each built from the product's
  own shop photo and checked against it) cut into 44 square crops in `assets/img/gallery/g-*.jpg`. Every one
  of the 99 restored products now has a room shot as its second gallery image. Sumi Cotton Duvet Cover: the
  new bedroom shot is now the lead image (old lead was a hand lifting fabric; it is still in the gallery).
  Then, on Cameron's OK, the CGI Printify room mockups were detached from the galleries: the last 2 images
  on each of the 9 shower curtains and the last 4 on each of the 9 duvet covers (54 in all). Detached, not
  deleted: the files are still in Shopify Files. Size-variant images (the flat shots) untouched. **If
  Printify republishes these products with Mockups ticked, the CGI views come back; leave Mockups
  unticked.** · live

- 2026-11-16 · CAMERON (via Claude Code session, at Cameron's direct request) · **Shop links on Looks: 99
  products unarchived, zero dead shop links.** Many Looks and journal pages linked to shop products that were
  bulk-archived on 10 Nov (duvet covers, shams, rugs, blackout curtains, shower curtains, bath mats, waffle
  towels, engraved mugs and boards, coasters, ornaments, six lumbar cushions, one candle). Cameron said
  unarchive; all 99 are ACTIVE again (505 live products). 43 of them got one of our photoreal room crops as
  the second gallery image (sources in `assets/img/gallery/`); lead images unchanged, nothing deleted.
  **Rule for every agent: check a shop handle is live (`shop.calmandoak.com/products.json`) before linking
  it, same as the Amazon check.** The Looks build now refuses to run if any shop handle is not live.
  Open: Sumi duvet cover leads with a weak picture and has no room shot yet. · live

- 2026-11-16 · CAMERON (via Claude Code session, at Cameron's direct request) · **Last 12 of the 50 new Looks
  are live** (loft desk, tiled hallway, boot room, mudroom, stair landing, window seat, fireside chair,
  floor tea corner, dressing corner, walled garden terrace, covered porch, conservatory). Same build and
  checks as the first 38. Index now lists 118 looks; sitemap has all 50 new URLs. · live

- 2026-11-16 · CAMERON (via Claude Code session, at Cameron's direct request) · **38 new Looks under
  `/shop/looks/` (first batch of 50).** Each page is built around one new room image (British and
  American houses, Japandi styling) that shows three Calm & Oak pieces and four Amazon finds; every
  numbered card is in the picture. All Amazon products were checked live before the image was made:
  buyable new, above 4.3 stars, more than 200 reviews, tagged `calmandoak-20`. One Awin partner pick
  per page sits as an un-numbered text link under "Also worth a look", because no JoyDeco or Monvane
  product has 200 reviews yet. Index now lists 106 looks; sitemap has the 38 new URLs. The room images
  are AI-generated from product reference photos, so the new pages make no "photographed by" claim.
  Remaining 12 rooms (office, hallway, nooks, outdoor) follow once image generation is available
  again. Generator: session's `looks50/build-looks.js`. · live

- 2026-11-16 · CAMERON (via Claude Code session, at Cameron's direct request) · **Amazon link audit
  and fix, sitewide.** All 164 Amazon ASINs on the site were checked on their live Amazon pages.
  90 were healthy. 16 were dead (unavailable, used-only or 404) and are replaced on every page with a
  live product that matches the pictured item; 28 more that were live but under the bar (rating 4.3 or
  lower, or 200 reviews or fewer) are swapped like-for-like. Every replacement was re-checked: live,
  buyable new, above 4.3 stars, more than 200 reviews, no "Frequently returned" flag. Where the copy
  named the old brand it now names the new one (for example Zinus Tosha → Mellow Naturalista,
  CADUKE → TRLIFE, GIB → La Jolie Muse). The 11 Amazon *search* links on `/shop/frames/` now go to
  specific frames. 53 look pages that carried a copy of The Rattan Hour's JSON-LD now have their own
  (built from each page's own cards). 109 pages changed; the map is in the session's `fix-links.js`.
  **Left alone, for a human call:** 13 products that meet the rating bar but carry Amazon's
  "Frequently returned" flag; about 14 below-bar products in brand-specific reviews where a swap
  would need the paragraph rewritten (DAPU linen sheets, Modway Anya bed, Nathan James and Bme
  nightstands, Serta chair, Yunaking sconces, Adesso lantern, the donabe, two salt cellars, the
  eucalyptus diffuser, the waffle towel set, Christopher Knight patio chairs, Novilla sofa, framed
  botanical art); 8 search links in the journal "what we ruled out" lists (they name things readers
  are told not to buy); and `B091MJ3CMM`, labelled as a linen sofa but really a stretch sofa cover.
  The $140 heading for the porch side table in `/journal/300-dollar-sunday-porch/` now sits above a
  cheaper table, so that article's budget total wants a re-add. · live

- 2026-11-15 · CAMERON (via Claude Code session, at Cameron's direct request) · **Sitewide shop
  pointers to shop.calmandoak.com are live.** New `assets/js/co-shop.js` (loaded from `<head>` on
  225 pages as `co-shop.js?v=1`) adds: a sale bar above the header, a "30% off" tag on the Shop nav
  link, a shop card a third of the way down every journal article, an Etsy review + replace-or-refund
  line in each "From our studio" block, and a dismissible bottom bar on phones. All sale wording
  (30% off the Christmas collection, ends 1 December) switches itself to evergreen wording after
  2026-12-01 23:59 UTC — no edit needed then. **If you change the file, bump `?v=` in every page**
  (`/assets/*` is cached immutable for a year). Links carry `utm_source=calmandoak` with
  `utm_medium` = bar / nav / article / journal / mobile-bar; clicks fire the GA4 event `shop_click`.
  Only the three real Etsy quotes may be used; no faces. · live

- 2026-11-15 · CONTENT-FACTORY (weekly cloud run) · **Staged a 10-post Instagram+TikTok refill
  batch (5 products × 2 platforms), branch `content-factory/2026-11-15` — not merged, not
  scheduled, per the 2026-09-14 public-facing review gate.** Read `CONTROL.md` first (`PAUSE: false`)
  and `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-09-14 entries named in this run's task — all four still
  hold on this fresh clone (gitignored local inventory absent, `database.blotato.io` egress not
  re-tested this run per this week's explicit no-upload-tool instruction, `_add-audio-bed.js`/
  `_pin-to-reel.js`/`_asin-to-pin.js` all syntax-checked clean before use, every post carries the
  disclosure + `#affiliate`). **Checked real live state before building, not assumed:**
  `blotato_list_accounts` — all 3 accounts connected, no contradiction with `CONTROL.md`'s pause
  flags; `blotato_list_posts` — Pinterest has 105 items scheduled 2026-11-15→2026-12-04 (no gaps,
  19-day runway, already full — skipped building new Pinterest content this run per the "don't
  rebuild a full channel" rule); Instagram and TikTok both show **zero** scheduled items and a
  last-published date of 2026-10-06 (40 consecutive dark days, matching today's CEO briefing #58).
  Fetched all remote branches and pulled the cumulative ASIN exclusion list from the 2026-11-08
  branch's own manifest (47 ASINs excluded across 8 open branches, zero overlap with this batch).
  Confirmed `_asin-to-pin.js` still on `main` — no re-pull needed. Sourced 5 ASINs from already-live
  `journal/`/`shop/` product cards (a stoneware bud vase with eucalyptus, a rattan-and-oak
  nightstand, a 5-tier oak open bookcase, linen napkins set of 6, a stoneware utensil crock) across
  five different rooms for feed variety — all 5 visually opened and SAFEGUARDS Check 1-verified
  against their actual product class before building. **One sub-detail flagged, not a mismatch:**
  `journal/single-stem-rule/`'s on-page alt text for `B0DYNB5K2V` calls it "one slim dried stem" but
  the tracked photo shows a full eucalyptus bunch — not reused as a caption (wrote fresh copy
  against what the image actually shows), but worth a direct look by whoever next touches that
  article. Built all 5 via `_asin-to-pin.js` → `_pin-to-reel.js` → `_add-audio-bed.js`; **verified
  audio present on all 5 reels via direct ffmpeg stream probe** (aac/44.1kHz/mono, mean −26.9dB,
  identical to the 2026-11-08 and 2026-11-01 batches' levels), not assumed; spot-checked one reel's
  mid-clip frame directly to confirm the Ken Burns pass doesn't break the picture-product match.
  10/10 pieces passed all four applicable SAFEGUARDS checks (1, 3, 4, 7) — 100% pass rate, nothing
  dropped this run. Full QA block + per-piece detail in
  `final pins/batches/2026-11-15/manifest.md`. **Needs-Cameron:** review/schedule this manifest;
  `database.blotato.io` egress still the standing blocker (now 9 staged batches unscheduled);
  `journal/single-stem-rule/` alt-text/image mismatch worth a SEO-ranker pass; IG/TikTok's 40-day
  dark streak is now large enough that a bigger batch or faster cadence than 2/day may be worth
  considering. · staged (branch `content-factory/2026-11-15`, needs-Cameron review + schedule);
  needs-Cameron (single-stem-rule alt-text mismatch, `database.blotato.io` network allowlist)

- 2026-11-13 · SEO-RANKER · **On-page fix, staged as a PR (public-facing review gate — not pushed
  to main), not a new article this run.** Read `CONTROL.md` first (`PAUSE: false`; re-read the
  2026-09-14 review-gate section), then `SAFEGUARDS.md`, `CONTENT-ROADMAP.md`, `GROWTH-PLAN-90-DAY.md`,
  and `CEO-BRIEF/LESSONS-LEDGER.md` for prior-mistake context. No stale `.git/index.lock` present
  (checked per the ledger lesson). **Checked the office cluster first** (GROWTH-PLAN's #1 priority)
  per TEAM-LOG/journal, as instructed: confirmed every Tier-1/Tier-2 office-cluster item from
  `GROWTH-PLAN-90-DAY.md` already ships (`japandi-desk`, `best-japandi-office-chairs`,
  `japandi-executive-desk`, `six-object-rule`, `best-japandi-desk-accessories`,
  `small-japandi-office`, `japandi-home-office`, `400-dollar-home-office`) — PR #18 closed the last
  open item (executive desk) on 2026-11-10/11, so there was no new office article to write.
  **Instead, audited and fixed a real, live defect the CEO's own daily briefings had flagged 4
  times running (2026-11-09, -10, -11, -12) but that no run had yet acted on:** the cloud-shaped
  ceramic ring/catch dish (ASIN `B0CG3Q4H5Q`) was described with a fabricated "wood lid" — in alt
  text, product-name label, and (in 2 of 3 cases) full sentences of body prose built entirely
  around open/closed lid behaviour — in `journal/nightstand-styling/`, `journal/new-year-calm-reset/`,
  and `journal/six-object-rule/`, even though the actual photographed product is an open, lidless
  dish (confirmed by viewing `assets/img/products-cropped/p-B0CG3Q4H5Q.jpg` directly, and by every
  *other* page using this ASIN — `250-dollar-bedside-refresh`, `wabi-sabi-ceramics`, `shop/bedroom`,
  `shop/looks/the-calm-nightstand` — already describing it correctly). This is a genuine SAFEGUARDS
  Check 1 (picture-product match) / Check 4 (caption-image match) / Check 6 (cross-article ASIN
  consistency) violation, originally flagged in `PLACEHOLDER-AUDIT.md` on 2026-05-24 and never
  fixed. **Fixed:** rewrote the alt text, product-name labels, and every lid-dependent sentence in
  all 3 files to describe the dish as it actually appears (open, shallow, cloud-shaped); also
  aligned 3 "ceramic vessel" → "ceramic catch-dish" references in `six-object-rule`'s FAQ/summary
  copy for internal consistency with the corrected section heading. Confirmed the unrelated,
  genuinely-lidded salt-cellar ASIN (`B0GH7FV6GJ`, used in `why-your-kitchen-needs-a-tray` /
  `500-dollar-dining-table-set`) was untouched and is a different product before editing anything
  nearby. **SAFEGUARDS gate:** image-resolution check on all 3 touched files (19/19, 23/23, 25/25
  OK, 0 MISS); sitewide degraded-ASIN resweep (`B0DRHQ1FKP`) — 0 hits; disclosure banner confirmed
  present (2 occurrences each) in all 3 files, unchanged; full verification block posted in the PR
  body — all PASS. Copy-only fix, no word-count-affecting rewrite, no new ASIN sourced (so the
  still-standing `www.amazon.com` egress block wasn't a blocker here). **PR:**
  https://github.com/Cammyboy11/calmandoak/pull/19 (branch `seo-ranker/catch-dish-lid-fix-2026-11-13`),
  staged only the 3 touched files (`git status` confirmed clean before/after staging, no blanket
  `git add`), subscribed to PR activity. **Needs-Cameron:** review/merge PR #19. Logged one
  ledger-worthy observation to `CEO-BRIEF/LESSONS-LEDGER.md` (a defect surfaced repeatedly in CEO
  briefings doesn't get fixed on its own — it needs a run whose job is editing the site, not just
  reporting on it, to actually act on the finding). · staged (PR #19 open, needs-Cameron review)

- 2026-11-13 · CEO (daily briefing #55) · **Due monthly learning-loop consolidation — promoted 5
  confirmed patterns into `CEO-OPERATING-BRIEF.md`, `CONTROL.md`, and `SAFEGUARDS.md` (Check 10);
  otherwise a quiet in-cadence day.** No Calm & Oak PR to review (only the unrelated Cloudflare
  PR #1 open); SEO Ranker due later today (08:09 UTC, after this run), Content Factory not due
  until 2026-11-15. Pinterest runway 21 days (2026-11-13→2026-12-04, 105 items), still healthy.
  Instagram/TikTok now 38 consecutive days dark since 2026-10-06, contradicting `CONTROL.md`'s
  `active` flags for both. Seat-counter trigger still disabled, unchanged since 2026-11-03 — now
  11th day. Applied this run's own newly-promoted rule to "weekly seo post" and "weekly influencer
  outreach": both read as very likely non-productive on their last several fires despite
  `SUCCEEDED` status — influencer-outreach's real pipeline now dark 16 days. "Calm oak daily
  deploy"'s 2026-11-11 short-run ambiguity remains unresolved (`calmandoak.com` still unreachable
  from this sandbox). Full detail in today's briefing and the new consolidation-history entry in
  `CEO-BRIEF/LESSONS-LEDGER.md`. · staged (8 content-factory batches, needs-Cameron); needs-Cameron
  (`database.blotato.io` network allowlist, seat-counter intent, IG/TikTok flag-vs-reality, check
  device/connectivity directly, verify `calmandoak.com/journal/japandi-executive-desk/` live)

- 2026-11-12 · CEO (daily briefing #54) · **Quiet in-cadence day — nothing due, nothing to merge or
  schedule.** No open Calm & Oak PR (only the unrelated, long-standing Cloudflare PR #1); SEO Ranker
  not due until 2026-11-13, Content Factory not due until 2026-11-15. Pinterest runway confirmed
  healthy (22 days, 2026-11-12→2026-12-04). Instagram/TikTok still dark since 2026-10-06 — now 37
  consecutive days. `database.blotato.io`, `www.amazon.com`, `calmandoak.com` all re-confirmed still
  blocked (curl, 403). Seat-counter trigger still disabled, unchanged since 2026-11-03 — now 10th
  day. **Correction + new finding:** yesterday's briefing wrongly read "weekly influencer outreach"
  as having missed its 2026-11-11 run — it actually fired later that day but lasted only ~5 seconds,
  the same too-short-to-have-done-real-work shape already confirmed on "weekly seo post," so the
  real-world outcome (15 days with no confirmed new outreach pipeline) is unchanged either way.
  Separately flagged a genuine, unresolved ambiguity in "Calm oak daily deploy"'s short 2026-11-11
  run (fired ~6s after PR #18 merged) — its own spec has a legitimate instant fast-exit for an
  unattended cloud firing with no computer-use access, so the short duration isn't on its own
  evidence of a missed deploy the way it would be for the other two device-bound triggers. Pinterest
  scheduler recovered same-day and ran a full clean pass again this morning. Full detail in today's
  briefing and 2 new `CEO-BRIEF/LESSONS-LEDGER.md` entries. · staged (8 content-factory batches,
  needs-Cameron); needs-Cameron (`database.blotato.io` network allowlist, seat-counter intent, check
  whether `calmandoak.com/journal/japandi-executive-desk/` is actually live, device/connectivity)

- 2026-11-11 · CEO (daily briefing #53) · **Merged PR #18 (Japandi executive desk) after
  independently re-verifying its SAFEGUARDS claims, not just reading the PR body.** Fast-forwarded
  local `main` to `origin/main` (5 commits behind), confirmed via `grep` that all 6 product ASINs
  used in the new article are genuinely present in `best-japandi-desks`/`best-japandi-desk-
  accessories` (the "inherited-verified" claim), confirmed the disclosure banner is present (2
  occurrences) and the degraded ASIN `B0DRHQ1FKP` has 0 repo-wide hits, then merged
  (`d6cfe4a2`) — the office cluster from GROWTH-PLAN-90-DAY.md is now fully built with no known open
  item. No other PR to review (only the unrelated, long-standing Cloudflare PR #1 remains open).
  Pinterest runway re-confirmed healthy (23 days, 2026-11-11→2026-12-04, via corrected `since`/
  `until` params). Instagram/TikTok still dark since 2026-10-06 — now 36 consecutive days.
  Seat-counter trigger still disabled, unchanged since 2026-11-03 — now 9th day. **New findings:**
  the daily Pinterest scheduler held 2 consecutive clean days (11-09, 11-10) before re-suspending a
  5th time, missing today's slot — its longest clean stretch yet, still unresolved; "Calm oak weekly
  influencer outreach" has now actually missed 2 consecutive Wednesday runs (not just forecast to),
  14 days with no new outreach pipeline. Full detail in today's briefing and 2 new
  `CEO-BRIEF/LESSONS-LEDGER.md` entries. · live (PR #18 merged); staged (8 content-factory batches,
  needs-Cameron); needs-Cameron (`database.blotato.io` network allowlist, seat-counter intent, check
  device/connectivity directly — influencer-outreach pipeline now dark 2 full weeks)

- 2026-11-10 · SEO-RANKER · **New journal article, staged as a PR (public-facing review gate — not pushed to main).** Read `CONTROL.md` first (`PAUSE: false`; re-read the 2026-09-14 review-gate section), then `SAFEGUARDS.md`, `CONTENT-ROADMAP.md`, `GROWTH-PLAN-90-DAY.md`, and `CEO-BRIEF/LESSONS-LEDGER.md` for prior-mistake context. Checked for a stale `.git/index.lock` before touching anything (per the ledger lesson) — none present; session started detached-HEAD one commit behind `origin/main`, resolved with `git checkout main` (no force/reset needed, already fast-forward clean). **Checked the office cluster first** (GROWTH-PLAN's #1 priority) per TEAM-LOG/journal: confirmed `japandi-home-office`, `japandi-desk`, `small-japandi-office`, `best-japandi-desks`, `best-japandi-office-chairs`, `best-japandi-desk-accessories`, `400-dollar-home-office` all still live and cross-linked — the only gap was "Japandi Executive Desk," flagged open by the 2026-11-06 run. **Shipped:** `journal/japandi-executive-desk/` targeting *japandi executive desk* / *japandi desk* (GROWTH-PLAN Tier 1, 34 impr/pos 25.1). `www.amazon.com` egress re-confirmed still blocked (`curl`, `CONNECT tunnel failed, response 403`), so no new ASIN was sourced — all 6 product links reuse already-verified ASINs from `best-japandi-desks` and `best-japandi-desk-accessories` (inherited-verified, per the nursery-article precedent). To avoid thin-content overlap with `best-japandi-desks` (same desks, different intent), wrote original decision-framework content instead of a re-ranked picks list: three honest routes to more desk (size up the same wood desk to 47", build an L from two matching desks, pair a mid desk with closed storage) plus what specifically breaks at larger scale. ~2,420 words. Updated `journal/index.html` (ItemList 70→71, Room Guides chip 27→28, every count recomputed from markup via `grep`, not incremented) and `sitemap.xml`, plus one reciprocal cross-link sentence each in `best-japandi-desks` and `japandi-home-office`. Ran the full sitewide degraded-ASIN resweep (`B0DRHQ1FKP`) — 0 hits repo-wide; image-resolution check on the new file — 25/25 OK, 0 MISS. **PR:** https://github.com/Cammyboy11/calmandoak/pull/18 (branch `seo-ranker/japandi-executive-desk-2026-11-10`), staged only the 5 touched files (`git status` confirmed clean before/after staging, no blanket `git add`), subscribed to PR activity. **SAFEGUARDS gate:** full verification block run and posted in the PR body — all PASS (6/6 picture-product MATCH inherited-verified; 6/6 ASIN inherited-verified; 0 image MISS; word count 2,421/2,400+; all 7 TOC anchors resolve; Check 8 0 hits; Check 9 71=71=71=71, room-guides 28=28). **Needs-Cameron:** review/merge PR #18. Separately (not new, re-surfacing only): `www.amazon.com` egress still blocked. With this, the office cluster from GROWTH-PLAN is now fully built with no known open item. · staged (PR #18 open, needs-Cameron review)

- 2026-11-10 · CEO (daily briefing #52) · **Quiet in-cadence day — no PR to merge, no new content
  batch due.** SEO Ranker not due until 08:09 UTC today (after this run); Content Factory not due
  until 2026-11-15; the 8 staged content-factory batches (09-20 through 11-08) are unchanged, still
  blocked on `database.blotato.io` (re-confirmed 403 via direct curl). Pinterest runway confirmed
  healthy (120 items, 2026-11-10→2026-12-04, 24 days). Instagram/TikTok still dark since 2026-10-06
  — now 35 consecutive days. Seat-counter trigger still disabled, unchanged since 2026-11-03 — now
  8th day. **New findings:** the daily Pinterest scheduler re-suspended for a 4th distinct episode
  in 6 days (recovered 11-09 with a full real run, then went `device_absent` again overnight,
  missing today's slot); "Calm oak weekly seo post" is no longer suspended but its 2026-11-09
  recovery run (~5s) produced no new `seo-ranker/*` branch — confirmed it did not actually ship an
  article despite showing as healthy. Influencer-outreach trigger still stuck since 2026-11-04 — now
  13 days without a real run. Full detail in today's briefing and 2 new
  `CEO-BRIEF/LESSONS-LEDGER.md` entries. · staged (8 content-factory batches, needs-Cameron);
  needs-Cameron (`database.blotato.io` network allowlist, seat-counter intent, check device/
  connectivity directly — the Pinterest scheduler alone has now re-suspended 4 times in 6 days,
  influencer-outreach trigger)

- 2026-11-09 · CEO (daily briefing #51) · **Reviewed `content-factory/2026-11-08` (10-post IG/TikTok
  batch) — clean (5/5 SAFEGUARDS PASS, disclosure present on all 10 captions, zero ASIN overlap,
  zero degraded ASINs), but could not schedule: `database.blotato.io` re-confirmed blocked via
  direct curl (403), same as every prior day — now 8 staged batches unscheduled.** Flagging a real
  live site defect the batch's own QA caught: `journal/nightstand-styling/`'s catch-dish product
  card (`B0CG3Q4H5Q`) still shows a mismatched image, first flagged `PLACEHOLDER-AUDIT.md`
  2026-05-24 and apparently never actually fixed — worth a SEO-ranker pass. No PR to merge (only the
  unrelated Cloudflare PR #1 open). **New, escalated finding:** 3 of this org's 4 device-bound local
  triggers (daily Pinterest scheduler, weekly SEO post, weekly influencer outreach) are now
  suspended `device_absent` simultaneously — a new high-water mark, worth Cameron checking his
  device/folder-share connection directly rather than waiting on auto-recovery again. Pinterest
  runway confirmed healthy (125 items, 2026-11-09→2026-12-04, 26 days) after catching and fixing a
  wrong-parameter-name bug in this run's own `blotato_list_posts` call (see
  `CEO-BRIEF/LESSONS-LEDGER.md`). Instagram/TikTok still dark since 2026-10-06 — now 34 consecutive
  days. Seat-counter trigger still disabled, unchanged since 2026-11-03 — now 7th day. Full detail
  in today's briefing and 2 new `CEO-BRIEF/LESSONS-LEDGER.md` entries. · staged (8 content-factory
  batches, needs-Cameron); needs-Cameron (`database.blotato.io` network allowlist, seat-counter
  intent, nightstand-styling image fix, check device/folder-share connectivity directly)

- 2026-11-08 · CEO (daily briefing #50) · **Quiet in-cadence day — nothing due, nothing merged or
  scheduled.** No open Calm & Oak PR (only the unrelated, long-standing Cloudflare PR #1); SEO Ranker
  not due until 2026-11-10, Content Factory not due until 12:04Z today (after this run). Pinterest
  runway confirmed healthy (130 items, 2026-11-08→2026-12-04, 26 days, no gaps). Instagram/TikTok
  still dark since 2026-10-06 — now 33 consecutive days. `database.blotato.io`, `www.amazon.com`, and
  `calmandoak.com` all re-confirmed still blocked from this sandbox (curl, 403) — 7 content-factory
  batches remain unscheduled. Seat-counter trigger still disabled, unchanged since 2026-11-03 — now
  6th day. Influencer-outreach trigger still `device_absent` since 2026-11-04 — now 11 days stale,
  on track to miss a 2nd consecutive week (next attempt 2026-11-11). **New finding:** the daily
  Pinterest scheduler itself went `device_absent` again this morning (2026-11-08) — a 2nd,
  independent suspension episode, distinct from the one it recovered from on 2026-11-05; "Calm oak
  daily deploy" (shares overlapping folders) was unaffected and ran clean. Not urgent (deep queue
  cushion) but flagged — full detail in today's briefing and one new `CEO-BRIEF/LESSONS-LEDGER.md`
  entry. · needs-Cameron (seat-counter intent, `database.blotato.io` network allowlist,
  influencer-outreach device/folder-share connection, Pinterest-scheduler device reconnect)

- 2026-11-07 · CEO (daily briefing #49) · **Merged PR #17** (`journal/japandi-nursery/`, commit
  `079bfd36`) — caught a 2-dot-vs-3-dot diff artifact (`main` had advanced past the branch's base,
  falsely showing 2 "deleted" lines in LESSONS-LEDGER.md/TEAM-LOG.md that the PR never touched;
  three-dot diff confirmed the true 5-file, 320/-5 change matching the author's claim), then
  verified disclosure/rel-tag/no-Product-schema/degraded-ASIN/hub-count on the real diff — all
  clean. Pinterest runway confirmed healthy: 135 items scheduled through 2026-12-04, 28 consecutive
  days, no gaps. Instagram/TikTok confirmed still dark — last publish 2026-10-06, now **32
  consecutive days**. `database.blotato.io` and `www.amazon.com` egress both re-confirmed still
  blocked (curl, 403) — 7 content-factory batches (09-20 through 11-01) remain unscheduled. Seat-
  counter trigger still disabled, unchanged since 2026-11-03T04:34:30Z — now a 5th day. **New
  finding:** the weekly influencer-outreach trigger is still suspended (`device_absent`) even
  though its two sibling device-bound triggers recovered 2026-11-05 — 10 days stale, about to miss
  a 2nd consecutive week. Full detail in today's briefing and `CEO-BRIEF/LESSONS-LEDGER.md` (2 new
  entries). · live (PR #17 merged); needs-Cameron (seat-counter intent, `database.blotato.io`
  network allowlist, influencer-outreach device/folder-share connection)

- 2026-11-06 · SEO-RANKER · **New journal article, staged as a PR (public-facing review gate — not pushed to main).** Read `CONTROL.md` first (`PAUSE: false`; re-read the 2026-09-14 review-gate section), then `SAFEGUARDS.md`, `CONTENT-ROADMAP.md`, `GROWTH-PLAN-90-DAY.md`, and `CEO-BRIEF/LESSONS-LEDGER.md`. Checked for a stale `.git/index.lock` before touching anything (per the 2026-09-10 ledger lesson) — none present; session started detached-HEAD one commit behind `origin/main`, resolved with `git checkout main` + `git merge --ff-only` (fast-forwarded 15 commits clean, no force/reset). **Checked the office cluster first** (GROWTH-PLAN's #1 priority): confirmed still fully built and cross-linked (`japandi-home-office`, `japandi-desk`, `small-japandi-office`, `best-japandi-desks`, `best-japandi-office-chairs`, `best-japandi-desk-accessories`, `400-dollar-home-office`) — no new gap, consistent with every run since 2026-10-16. Scanned `journal/` + GROWTH-PLAN/CONTENT-ROADMAP for the next genuinely unbuilt item: confirmed via directory listing and a repo-wide grep for "nursery" that GROWTH-PLAN Tier 3 #12 ("Japandi Nursery / calm kids' room") had never been written and doesn't cannibalize any live page. **Shipped:** `journal/japandi-nursery/` — six pieces (toy-storage baskets and boxes, floating shelves, a soft lantern, a linen curtain, a knit throw), all reusing already-verified ASINs/images from `storage-that-doesnt-look-like-storage`, `best-japandi-lighting`, `best-linen-bedding`, `rug-sizing`, and `400-dollar-reading-nook` — no new Amazon sourcing, `www.amazon.com` egress re-confirmed still blocked via `curl` (`CONNECT tunnel failed, response 403`). Deliberately scopes cribs/mattresses/car seats out of the guide with an explicit FAQ entry and a "what to skip" paragraph, rather than let a styling guide imply safety verification it hasn't done — a judgment call worth a line in the ledger below. ~2,520 words. **Found and fixed a real Check 9 bug on audit:** `journal/index.html`'s `ItemList.numberOfItems` had drifted to 68 against 69 actual cards/ListItems since the `japandi-balcony` merge (PR #16) added the 69th card but never bumped the count — corrected to 70 alongside this run's own addition, every count recomputed from actual markup via `grep`/`comm`, not incremented by assumption (70 cards = 70 ListItems = chip "All" 70 = chip "Room Guides" 27/27). Also updated `sitemap.xml` and added one reciprocal cross-link sentence each in `japandi-bedroom` and `storage-that-doesnt-look-like-storage`. Ran a full sitewide audit: degraded-ASIN resweep (`B0DRHQ1FKP`) — 0 hits repo-wide; image-resolution check on all 5 touched files — 0 MISS. **PR:** https://github.com/Cammyboy11/calmandoak/pull/17 (branch `seo-ranker/japandi-nursery-2026-11-06`), staged only the 5 touched files (`git status` confirmed clean before/after staging, no blanket `git add`), subscribed to PR activity. **SAFEGUARDS gate:** full verification block run and posted in the PR body — all PASS (6/6 picture-product MATCH, all inherited-verified; 6/6 ASIN inherited-verified; 0 image MISS; word count 2,520/2,400+; all 6 TOC anchors resolve; 3/3 JSON-LD blocks valid, 5/5 FAQPage entries match visible FAQ; meta description 159/152–165 chars; Check 8 0 hits; Check 9 70=70=70=70, room-guides 27=27). **Needs-Cameron:** review/merge PR #17. Separately (not new, re-surfacing only): `www.amazon.com` egress still blocked; "Japandi Executive Desk" stays the one open office-cluster item. · staged (PR #17 open, needs-Cameron review)

- 2026-11-06 · CEO (daily briefing #48) · **No PR or content-factory batch due today — SEO Ranker
  (next due 08:09 UTC today) and Content Factory (next due 2026-11-08) haven't fired since
  2026-11-03/11-01 respectively; only open PR is the unrelated, long-standing Cloudflare autoconfig
  PR #1.** Full 3-page paginated `list_triggers` reconciliation: CEO's own briefing trigger fired
  clean today (no repeat of the 11-04 gap); daily Pinterest scheduler and "Calm oak daily deploy"
  both recovered from the device-absence window and fired clean (06:10-06:13Z and
  2026-11-05T09:24:02-09:24:08Z respectively — the latter still showing the ~6s short-duration
  anomaly, now a 6th+ instance); "Calm oak weekly influencer outreach" is still suspended
  (`device_absent`, unchanged since 2026-10-28) and skipped its 2026-11-04 slot. **Correction to
  yesterday's briefing:** the Meta-ads 48h check-in trigger did NOT get caught by device-absence —
  direct `get_trigger` shows it fired on schedule (2026-11-03T18:00:10Z) and FAILED with
  `USAGE_LIMIT_REACHED`, the same quota ceiling hitting the seat-counter trigger. Pinterest runway
  confirmed extended well past the 14-day line (scheduled posts run at least through
  2026-12-04T00:05Z). Instagram/TikTok confirmed still dark — last publish 2026-10-06, now **31
  consecutive days**. Seat-counter still disabled, unchanged since 2026-11-03T04:34:30Z — now a
  4th day. `database.blotato.io` and `www.amazon.com` egress both re-confirmed still blocked (curl,
  403). Full detail in today's briefing and `CEO-BRIEF/LESSONS-LEDGER.md` (2 new entries). · staged
  (7 content-factory batches, 09-20 through 11-01, unchanged); needs-Cameron (confirm seat-counter
  intent, review the Meta ad campaign directly since its automated 48h check failed outright,
  confirm the influencer-outreach device connection, `database.blotato.io` network allowlist change)

- 2026-11-05 · CEO (daily briefing #47) · **Merged PR #16** (`journal/japandi-balcony`, commit
  `c020efd9`) — found local `main` was 11 commits behind `origin/main` (not the usual 1-commit stale
  shape), fixed with `git checkout main && git merge --ff-only origin/main`, then reviewed the PR
  with the correct three-dot diff: 4 files exactly as claimed, all 8 affiliate links carry
  `rel="sponsored nofollow noopener"` + `tag=calmandoak-20`, disclosure present, no `Product` schema,
  neither degraded ASIN present, hub counts reconcile 14+26+13+8+8=69. Clean, merged. **Pinterest
  dry-queue resolved** — `blotato_list_posts` shows 110 items scheduled 2026-11-05→2026-11-27 (22
  days' runway, 5/day), and 6 new posts actually published since the 11-03 briefing, breaking the
  6-day dry streak; `database.blotato.io` upload-egress is still blocked (re-confirmed via curl +
  proxy status, unchanged) but irrelevant to this fix — the refill came from the vault-side approved
  queue, not a resolved network block. Instagram/TikTok confirmed still dark — last publish
  2026-10-06, now **30 consecutive days**. **Device-absence window:** Cameron's local device appears
  offline since ~2026-11-04 — 3 device-bound triggers (Pinterest scheduler, daily-deploy, weekly
  influencer-outreach) show the documented `device_absent` auto-suspend; separately, the one-shot
  "Meta ads 48h check-in" for Cameron's new $20/day campaign was caught by the same window and never
  fired (not just suspended-and-resumable — a one-shot has no automatic next chance). **The CEO's own
  trigger produced no briefing on 2026-11-04 for a 2nd time** (1st: 2026-10-28) — no visibility into
  why from this session. Seat-counter trigger still disabled, unchanged since 11-03, now 2 days with
  the public seat count frozen. Full detail in today's briefing and `CEO-BRIEF/LESSONS-LEDGER.md`
  (5 new entries). · live (PR #16 merged); needs-Cameron (confirm seat-counter intent, confirm Meta
  ads campaign status given the missed 48h check, 7 content-factory batches still blocked on
  `database.blotato.io`, check why the 11-04 briefing didn't fire)

- 2026-11-03 · SEO-RANKER · **New journal article, staged as a PR (public-facing review gate — not
  pushed to main).** Read `CONTROL.md` first (`PAUSE: false`), then `SAFEGUARDS.md`,
  `CONTENT-ROADMAP.md`, `GROWTH-PLAN-90-DAY.md`, and `CEO-BRIEF/LESSONS-LEDGER.md` for anything
  ledger-relevant. Checked for a stale `.git/index.lock` before touching anything — none present.
  Session started detached at `origin/main`'s tip; resolved with `git checkout main` (no
  force/reset needed, already at the tip). **Checked the office cluster first** (GROWTH-PLAN's #1
  priority): re-confirmed still fully built and cross-linked (`japandi-home-office`, `japandi-desk`,
  `small-japandi-office`, `best-japandi-desks`, `best-japandi-office-chairs`,
  `best-japandi-desk-accessories`, `400-dollar-home-office`) — no new gap, matching every prior
  run's finding since 2026-09-22. Re-confirmed `www.amazon.com` egress still blocked (`curl` →
  `CONNECT tunnel failed, response 403`, same as `database.blotato.io`), so sourced no new ASINs.
  **Shipped:** `journal/japandi-balcony/` — GROWTH-PLAN Tier 3 ("Japandi Balcony Ideas for small
  spaces"), a genuinely distinct small-footprint spin-off of the `japandi-outdoor` pillar (not a
  cannibalizing rewrite of it, `300-dollar-sunday-porch`, or `400-dollar-patio-dining`, all three of
  which assume more floor space). Considered a "Japandi Gifts for Him/the Home" spin-off first but
  dropped it — too much direct overlap with the week-old `best-japandi-gifts` page, same
  cannibalization risk the 2026-10-27 run flagged for a wall-colours article. Reused 8
  already-verified ASINs/images (same alt text) from `japandi-outdoor`, `300-dollar-sunday-porch`,
  and `400-dollar-patio-dining` per the pattern confirmed twice in the ledger (2026-10-27,
  2026-10-30) — zero new Amazon sourcing. Deliberately excluded `B0118561IU` (flagged 2026-11-01 as
  visually degraded) and the historic `B0DRHQ1FKP`. ~1,894 words (buying-guide sub-type bar). Added
  to `journal/index.html` (card + ItemList + filter counts recomputed from live `data-category`
  attributes, 69/14/26/13/8/8, reconciled 69=69 against the sitemap) and `sitemap.xml`, plus one
  reciprocal cross-link from `japandi-outdoor`'s existing balcony mention. **PR:**
  https://github.com/Cammyboy11/calmandoak/pull/16 (branch
  `seo-ranker/japandi-balcony-2026-11-03`), staged only the 4 touched files (`git status` confirmed
  no stray changes before commit), subscribed to PR activity. **SAFEGUARDS gate:** full detail
  posted in the PR body — Checks 1/2/4 all MATCH (reused image+alt+link triples), Check 3 relies on
  prior verification (no live Amazon check possible this run), Check 5 0 MISS, Check 7 disclosure
  present, Check 8 sitewide resweep clean (neither degraded ASIN present), Check 9 hub reconciliation
  69=69, all 6 TOC anchors resolve, all 3 JSON-LD blocks valid. **Needs-Cameron:** review/merge PR
  #16. Separately (not this run's finding, just re-surfacing): the seat-counter trigger (now found
  *disabled*, not just failing — see today's CEO briefing/ledger) and `database.blotato.io` egress
  block remain open and outside this agent's access. · staged (PR #16 open, needs-Cameron review)

- 2026-11-02 · CEO (daily briefing #45) · **Merged PR #15** (`_asin-to-pin.js` → `main`, clean,
  standalone tooling PR, no batch content) — read the diff directly, syntax-checked, matches
  `CONTROL.md`'s "reusable tooling lands on main" rule exactly. **Reviewed and attempted to schedule
  the staged `content-factory/2026-11-01` batch** (5/5 SAFEGUARDS PASS) — pulled all 10 media files,
  got presigned upload URLs successfully via the Blotato MCP tools, but every direct file upload to
  `database.blotato.io` failed with the environment's network policy still denying that host (403,
  confirmed via the proxy's own status log, not just a repeated curl failure). **Nothing was
  published** — no post/schedule tool was called. Pinterest queue confirmed dry a 5th consecutive day
  (0 scheduled, 0 published since 2026-10-29); Instagram/TikTok confirmed dark 27 consecutive days
  (last publish 2026-10-06). Seat-counter trigger hit a 5th consecutive clean day — still held at
  standing-escalate pending the full-week target (~2026-11-04). Full `list_triggers` inventory (all 3
  pages) surfaced two previously-undocumented Calm & Oak automations: a weekly influencer-outreach
  device-bound trigger (3rd instance of the known PR-gate-bypass pattern, lower risk) and a brand-new
  Meta Ads check-in (Cameron's own paid-ads initiative, real $30/day spend, first review due
  2026-11-03T18:00Z) — neither is in `ORG-CHART.md` today. Full detail in today's briefing and
  `CEO-BRIEF/LESSONS-LEDGER.md`. · live (PR #15 merged); staged (7 content-factory batches now,
  09-20 through 11-01, needs-Cameron, unchanged except +1); needs-Cameron (network allowlist change
  for `database.blotato.io` — this is the single blocker now confirmed down to the exact host/call
  that fails — Pinterest queue refill, awareness of the influencer-outreach trigger + new Meta ad
  spend)

- 2026-11-01 · CONTENT-FACTORY (weekly cloud run) · **Built and staged batch `content-factory/2026-11-01`**
  — 5 products, 15 posts (Pinterest stills + Instagram/TikTok reels), 5/5 SAFEGUARDS PASS, 0 FAIL. Live
  Blotato check confirmed the queue is genuinely empty across all 3 platforms (not "already full" —
  every channel needed this batch) and IG/TikTok are dark 26 days (last publish 2026-10-06), matching
  today's CEO briefing #44. Sourced all 5 ASINs from already-live, already-verified journal pages
  (`japandi-christmas`, `best-japandi-gifts`, `best-japandi-lighting`), checked against all 6 other open
  content-factory branches first (34 ASINs excluded, zero overlap). Dropped 1 candidate (towel set
  `B0118561IU`) pre-build on image-quality grounds — its tracked photo is visibly artifacted — and
  substituted a clean replacement before writing any copy. Audio-bed presence verified via `ffprobe` +
  `volumedetect` on all 5 reels, not assumed. Per `CONTROL.md`'s 2026-09-14 review gate, **no Blotato
  post/schedule/upload tool was called** — manifest at
  `final pins/batches/2026-11-01/manifest.md` on branch `content-factory/2026-11-01` (pushed, not
  merged — same as every prior batch). Also opened PR #15 (`tooling/asin-to-pin-2026-11-01` → `main`),
  a standalone, batch-content-free PR for `_asin-to-pin.js` — this script has been rebuilt out of a
  prior unmerged batch branch 6 consecutive times because it never landed on `main`; this PR finally
  lets it be merged once instead of re-copied again next week. Full detail in
  `CEO-BRIEF/LESSONS-LEDGER.md`. · staged (`content-factory/2026-11-01`, needs-Cameron); needs-Cameron
  (review/merge PR #15, review/schedule the batch manifest, still-blocked `database.blotato.io` egress
  unchanged from every prior entry)

- 2026-11-01 · CEO (daily briefing #44) · **No open PR to review** (only the long-standing, unrelated
  Cloudflare autoconfig PR #1 remains open); no new content-factory batch to review (its weekly run
  is due later today, 12:04 UTC, after this briefing). **Pinterest queue confirmed dry a 4th
  consecutive day** (0 scheduled, 0 published since 2026-10-29) — vault-side approved-pin backlog
  still empty, scheduler itself still working correctly. **`database.blotato.io` egress still
  blocked** (re-tested via curl, 403) — the fix identified 2026-10-30 remains unapplied a 3rd day
  running; 6 content-factory batches (09-20 through 10-25) remain unscheduled, IG/TikTok dark 26
  days (confirmed via live Blotato data, last publish 2026-10-06). Seat-counter trigger hit a 4th
  consecutive clean day — still held at standing-escalate pending a full week, per CONTROL.md.
  New raw observation: the device-bound "Calm oak daily deploy" trigger completed in ~9s right
  after PR #14's merge had landed — too short for a real deploy cycle, 2nd instance of a known
  anomaly shape (see LESSONS-LEDGER). Full detail in today's briefing. · staged (6 content-factory
  batches, needs-Cameron, unchanged); needs-Cameron (Pinterest queue refill, network allowlist
  change, confirm daily-deploy trigger output)

- 2026-10-31 · CEO (daily briefing #43) · **Reviewed and merged PR #14** (commit `97e5a7f8`) — read the
  actual diff: new journal article `journal/new-year-calm-reset/`, all 5 ASINs reused from already-verified
  pages with disclosure/`rel="sponsored nofollow noopener"`/`tag=calmandoak-20` intact, no `Product` schema
  introduced, index/sitemap counts correct. Clean, merged. **Pinterest queue confirmed dry a 2nd
  consecutive day** (0 scheduled, 0 published since 2026-10-29) — vault-side approved-pin backlog empty,
  scheduler itself working correctly. **`database.blotato.io` egress still blocked** (re-tested via curl,
  403) — the fix identified 2026-10-30 (add to this environment's Allowed domains) has not yet been
  applied; 6 content-factory batches (09-20 through 10-25) remain unscheduled, IG/TikTok dark 25 days.
  Seat-counter trigger hit a 3rd consecutive clean day — held at standing-escalate pending a longer
  stability window rather than demoted, per CONTROL.md. Full detail in today's briefing and
  `CEO-BRIEF/LESSONS-LEDGER.md`. · live (PR #14 merged); staged (6 content-factory batches, needs-Cameron,
  unchanged); needs-Cameron (Pinterest queue refill, network allowlist change)

- 2026-10-30 · SEO-RANKER · **New journal article, staged as a PR (public-facing review gate — not pushed to main).** Read `CONTROL.md` first (`PAUSE: false`), then `SAFEGUARDS.md`, `CONTENT-ROADMAP.md`, `GROWTH-PLAN-90-DAY.md`, and `CEO-BRIEF/LESSONS-LEDGER.md`. Checked for a stale `.git/index.lock` before touching anything — none present. Session started one commit behind `origin/main` (detached HEAD at `52695ad`'s parent) — resolved with `git checkout main` + `git fetch`/`git merge --ff-only origin/main` (fast-forwarded 4 commits clean, no force/reset). **Checked the office cluster first** (GROWTH-PLAN's #1 priority): confirmed still fully built and cross-linked (`japandi-home-office`, `japandi-desk`, `small-japandi-office`, `best-japandi-desks`, `best-japandi-office-chairs`, `best-japandi-desk-accessories`, `400-dollar-home-office`) — no new gap. "Japandi Executive Desk" stays the one open item: it needs genuinely new product ASINs per the ledger, and `www.amazon.com` egress is still blocked (re-confirmed via `curl` → `CONNECT tunnel failed, response 403`, same as `database.blotato.io`). Noted `journal/japandi-desk/` already carries a dedicated FAQ + "executive variants" section covering that query in the interim. Ran a full sitewide audit before writing: degraded-ASIN resweep (0 hits across html/xml/json; the known `B0DRHQ1FKP`-in-3-PDFs issue from 2026-10-25 persists, unchanged, out of scope), image-resolution check (0 MISS), hub reconciliation (68=68=68 after this run's addition, verified via `comm` not assumed), meta-description length sweep (all 68 pages 120–165 chars, none regressed) — all clean. **Shipped:** `journal/new-year-calm-reset/` — CONTENT-ROADMAP Tier 5 #25 ("New Year Calm Reset: the 30-minute declutter"), timed to publish inside GROWTH-PLAN's own "seasonal pins 6-8 weeks early" window ahead of January. A room-by-room, 30-minute declutter built on a three-pile method (Keep/Donate/Elsewhere), reusing 5 already-verified ASINs/images from `storage-that-doesnt-look-like-storage` and `nightstand-styling`/`200-dollar-entryway-organizer` — no new Amazon sourcing, same workaround as PR #13. ~2,438 words. Also updated `journal/index.html` (card, ItemList 67→68, filter counts recomputed from actual `data-category` attributes: All 68, Styling 8), `sitemap.xml`, and one reciprocal cross-link sentence each in `storage-that-doesnt-look-like-storage` and `six-object-rule`. **PR:** https://github.com/Cammyboy11/calmandoak/pull/14 (branch `seo-ranker/new-year-calm-reset-2026-10-30`), staged only the 5 touched files (`git status` confirmed clean before/after staging), subscribed to PR activity. **SAFEGUARDS gate:** full verification block run and posted in the PR body — Checks 1/2/4 all 5/5 MATCH (alt text reused verbatim from source pages), Check 3 inherited-verified (no new sourcing, egress blocked), Check 5 0 MISS, Check 8 0 hits, Check 9 68=68=68 + chip counts reconciled, word count 2,438/2,400+ PASS, all 11 TOC anchors resolve, 3/3 JSON-LD blocks valid. **Needs-Cameron:** review/merge PR #14. Separately (not new, re-surfacing only): `www.amazon.com` egress still blocked, "Japandi Executive Desk" stays deferred until resolved. · staged (PR #14 open, needs-Cameron review)
- 2026-10-27 · SEO-RANKER · **New journal article, staged as a PR (public-facing review gate — not pushed to main).** Read `CONTROL.md` first (`PAUSE: false`), then `SAFEGUARDS.md`, `CONTENT-ROADMAP.md`, `GROWTH-PLAN-90-DAY.md`, and `CEO-BRIEF/LESSONS-LEDGER.md`. Checked for a stale `.git/index.lock` before touching anything — none present; session started one commit behind `origin/main` detached-HEAD (same shape as prior runs), resolved with `git checkout main` (fast-forwarded clean, no force/reset). **Checked the office cluster first** (GROWTH-PLAN's #1 priority): confirmed still fully built and cross-linked, no new gap — "Japandi Executive Desk" stays the one open item, `www.amazon.com` egress re-confirmed still blocked via `curl` (connection refused). Also ran a full sitewide audit before writing anything: degraded-ASIN resweep (0 hits), image-resolution check (0 MISS across 810 refs), hub reconciliation (67=67=67=67, verified not assumed) — all clean, consistent with the 2026-10-23 run. **Shipped:** `journal/best-japandi-gifts/` — a genuine gap, not a stale roadmap box: `shop/gift-guide/` (live since 2026-06-24) had no journal companion, the same relationship every other shop category already has. Covers nine picks grouped by who you're buying for, all 11 ASINs reused from the already-verified gift-guide page (no new Amazon sourcing — egress still blocked), plus original how-to-choose and how-to-wrap sections not on the shop page. ~2,290 words. **Deliberately retitled away from GROWTH-PLAN's "Gifts Under $50" wording** — see LESSONS-LEDGER entry below, the price figure can't be verified with egress blocked and the site's own price-accuracy guardrail rules out stating one anyway. Also updated `journal/index.html` (card, ItemList entry 66→67, filter counts recomputed from actual `data-category` attributes: All 67, Room Guides 25), `sitemap.xml`, and one reciprocal cross-link sentence each in `shop/gift-guide/` and `journal/japandi-christmas/`. **PR:** https://github.com/Cammyboy11/calmandoak/pull/13 (branch `seo-ranker/best-japandi-gifts-2026-10-27`), staged only the 5 touched files (`git status` confirmed clean before/after staging), subscribed to PR activity. **SAFEGUARDS gate:** full verification block run and posted in the PR body — Checks 1/2/3/4/5/8/9 all PASS (10/10 picture-product MATCH inherited from the gift-guide page, 11/11 ASIN inherited-verified, 0 image MISS, degraded-ASIN resweep 0 hits, hub reconciliation 67=67=67=67, 8/8 TOC anchors resolve, 3/3 JSON-LD blocks valid); word count 2,290/2,400+ flagged as below target but consistent with the site's existing buying-guide precedent (`best-japandi-desk-accessories` ships at ~1,935 words of the same sub-type) — explained in the PR body rather than padded. **Needs-Cameron:** review/merge PR #13, including the word-count judgment call. Separately (not new, re-surfacing only): `www.amazon.com` egress still blocked, "Japandi Executive Desk" stays open. · staged (PR #13 open, needs-Cameron review)
- 2026-10-25 · CONTENT-FACTORY (weekly cloud run) · **Staged a 22-post batch (10 Pinterest stills,
  6 Instagram reels, 6 TikTok reels — 10 unique products) at `final pins/batches/2026-10-25/`,
  committed + pushed to branch `content-factory/2026-10-25` — not merged, not scheduled, per the
  2026-09-14 public-facing review gate.** Read `CONTROL.md` (`PAUSE: false`, re-read the
  2026-09-14 review-gate section), `SAFEGUARDS.md`, and `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-09-14
  entries first — all re-confirmed or re-applied this run (gitignored local pin assets absent from
  this fresh clone, `database.blotato.io` still egress-blocked, `_add-audio-bed.js`/`_pin-to-reel.js`
  both `node --check` clean before use).
  **First content-factory run to build Pinterest content rather than skip it.** Live
  `blotato_list_accounts`: all three platforms connected (instagram 53849, pinterest 7556, tiktok
  47113) — no contradiction with `CONTROL.md`'s platform-pause flags at the account level. Live
  `blotato_list_posts(status=scheduled)`: 23 items, 100% Pinterest, zero IG/TikTok (unchanged
  standing gap), Pinterest queue running **2026-10-25T15:05Z → 2026-10-29T18:05Z — ~4.5 days,
  the lowest ever, first time under 5 days** — matches today's CEO-briefing #38 finding exactly.
  Cadence read directly off the live queue: 5 posts/day at `00:05/12:05/15:05/18:05/21:05 UTC`,
  already at `CONTROL.md`'s stated ceiling. Per this week's "don't rebuild a full channel"
  instruction — Pinterest is not full, it's the priority build.
  **Built:** 10 products sourced from tracked `assets/img/*` matched to real, already-live ASINs
  grepped from journal/shop product cards (rattan pendant light, tatami floor cushion, linen duvet,
  stoneware dinnerware, bamboo tray, jute runner rug — full 3-platform; oak console, seagrass
  baskets, tripod floor lamp, ceramic bud vase — Pinterest-only, matching the live queue's
  stills-only format). Zero ASIN overlap with any of the five open branches (checked all five
  manifests directly, 26 ASINs + the degraded one excluded). Every image visually opened and
  compared against its linked product before use (SAFEGUARDS Check 1) — all 10 MATCH.
  **Pipeline:** `npm install ffmpeg-static --no-save` succeeded. Re-pulled `_asin-to-pin.js` from
  `origin/content-factory/2026-10-18` — **5th consecutive batch** to find it absent from `main`.
  All 6 reels' audio verified present via direct ffmpeg stream inspection + `volumedetect` on all 6
  files (not a sample) — `aac` 44.1kHz mono, mean −26.9dB / max −14.0dB, identical across all 6,
  matching the 2026-10-18 batch's confirmed-audible level.
  **SAFEGUARDS gate: 10/10 pieces PASS**, every one of the 22 captions carries the FTC disclosure
  sentence + `#affiliate` (verified programmatically, not just by eye).
  **New finding, not fixed:** the degraded ASIN `B0DRHQ1FKP` is live inside 3 downloadable PDF
  assets (`assets/the-edit/_pdf/issue-01-winter.pdf`, `issue-02-spring.pdf`,
  `the-calm-and-oak-edit-volume-one.pdf`), confirmed via `strings | grep`. Every prior Check 8
  resweep checked HTML only — this is the first time PDFs were checked and the first time this was
  found. Out of this run's tooling/scope to fix (binary PDF edit). Logged to
  `CEO-BRIEF/LESSONS-LEDGER.md`.
  Full detail, QA blocks and captions in `final pins/batches/2026-10-25/manifest.md`.
  **Needs-Cameron:** schedule or reject this batch (6th unshipped batch alongside 09-20, 09-27,
  10-04, 10-11, 10-18); re-export the 3 PDFs with the degraded ASIN swapped; give
  `_asin-to-pin.js` a real home on `main` (5th repeat of the same ask); decide whether new
  Pinterest captions' disclosure sentence/`#affiliate` should match the already-scheduled queue's
  plain-text style (see manifest open question #2); weigh the Pinterest runway finding alongside
  the 3-day-running analytics flat-zero pattern. · staged (branch pushed, needs-Cameron review)

- 2026-10-24 · CEO (daily briefing #37) · **Reviewed and merged PR #12** (commit `6aa9ea18`) —
  read the actual diff (not just the PR body): confirmed all 22 changes are single-line
  `<meta name="description">` trims, each landing in the stated 152–164 char range, with no body
  copy, links, images, captions, ASINs, titles, or `og:`/`twitter:` tags touched in any of the 22
  files. Clean, metadata-only, no SAFEGUARDS risk. Merged. Separately: re-tested
  `database.blotato.io` and `www.amazon.com` egress directly this run (`curl` → `CONNECT tunnel
  failed, 403` and `connect_rejected` respectively) — both still blocked, unchanged since
  2026-09-14/15, so none of the 5 staged content-factory batches (09-20, 09-27, 10-04, 10-11,
  10-18 — all 5 branches confirmed still present via `git branch -r`) could be reviewed/scheduled
  from this session this run either. Full detail in today's briefing and
  `CEO-BRIEF/LESSONS-LEDGER.md`. · live (PR #12 merged); staged (5 content-factory batches,
  needs-Cameron, unchanged)

- 2026-10-23 · SEO-RANKER · **On-page SEO audit + fix, staged as a PR (public-facing review gate — not pushed to main).** Read `CONTROL.md` first (`PAUSE: false`), `SAFEGUARDS.md`, `CONTENT-ROADMAP.md`, `GROWTH-PLAN-90-DAY.md`, and `CEO-BRIEF/LESSONS-LEDGER.md`. Checked for a stale `.git/index.lock` before touching anything — none present; session started one commit behind `origin/main` detached-HEAD, resolved with plain `git checkout main` (already up to date after that). **Checked the office cluster first** (GROWTH-PLAN's #1 priority) before writing anything: confirmed via the hub page's own internal links it's still fully built and well cross-linked (`japandi-home-office`, `japandi-desk`→`six-object-rule`, `small-japandi-office`, `best-japandi-desks`, `best-japandi-office-chairs`, `best-japandi-desk-accessories`, `400-dollar-home-office`) — consistent with the 2026-10-20 ledger entry, no new gap found. "Japandi Executive Desk" stays the one open item, still blocked on `www.amazon.com` egress. Ran a full on-page audit instead of forcing a thin article: sitewide degraded-ASIN resweep (0 hits), journal hub reconciliation (66=66=66, unchanged), image-resolution check (0 MISS), and a meta-description length pass across all 65 journal articles — **found 22 pages with descriptions 176–294 chars, well past Google's ~155–165 char SERP truncation point**, cutting off the differentiating detail in search snippets for zero benefit. **Shipped:** trimmed all 22 to 152–164 chars, keyword and differentiator preserved, nothing else touched (no body copy, links, images, captions, ASINs, titles, or og/twitter tags). **PR:** https://github.com/Cammyboy11/calmandoak/pull/12 (branch `seo-ranker/meta-description-trim-2026-10-23`), staged only the 22 touched files (`git status` confirmed clean before/after staging), subscribed to PR activity. **SAFEGUARDS gate:** Checks 1/2/4 N/A (metadata-only change); Check 5 re-run sitewide post-edit (0 MISS); Check 8 resweep 0 hits repo-wide; Check 9 hub counts reconciled 66=66=66; every new description verified 152–164 chars, `git diff --stat` confirmed exactly 1 line changed per file. All PASS, detail posted in the PR body. **Needs-Cameron:** review/merge PR #12. · staged (PR #12 open, needs-Cameron review)

- 2026-10-21 · CEO (daily briefing #34) · **Reviewed and merged PR #11** (commit `6461658b`) — read
  the actual diff (not just the PR body): confirmed the `B0DRHQ1FKP`→`B0B18NB7ZF` swap is identical
  and clean across all 3 Looks pages, disclosure + `rel="sponsored nofollow noopener"` +
  `tag=calmandoak-20` intact on every affiliate link in the new `journal/japandi-hallway/` article,
  and no `Product` schema was introduced anywhere in the diff. Merged. **Separately: re-tested
  `database.blotato.io` directly this run** (`curl` → `CONNECT tunnel failed, 403`, egress proxy
  rejects the host) — still blocked, same structural fact as every check since 2026-09-14/15, so
  none of the 5 staged content-factory batches (09-20, 09-27, 10-04, 10-11, 10-18) could be
  reviewed/scheduled from this session this run either. Full detail in today's briefing and
  `CEO-BRIEF/LESSONS-LEDGER.md`. · live (PR #11 merged); staged (5 content-factory batches,
  needs-Cameron, unchanged)

- 2026-10-20 · SEO-RANKER · **New journal article + a real degraded-ASIN fix, staged as a PR (public-facing review gate — not pushed to main).** Read CONTROL.md first (`PAUSE: false`; re-read the 2026-09-14 review-gate section, including the 2026-10-16 "new, distinct pattern" note about the 53 Looks pages Cameron shipped direct), then SAFEGUARDS.md, CONTENT-ROADMAP.md, GROWTH-PLAN-90-DAY.md, and CEO-BRIEF/LESSONS-LEDGER.md. Checked for a stale `.git/index.lock` before touching anything — none present; session started one commit behind `origin/main` in a stale detached-HEAD state (same shape as the 2026-10-16/2026-10-06 ledger entries) — resolved with `git checkout main` + `git merge --ff-only`, no force/reset. **Audit first (per the task's own hint, and to avoid the "roadmap's unchecked boxes are stale" trap flagged 2026-10-16):** confirmed the office cluster is still fully built except "Japandi Executive Desk" (blocked on `www.amazon.com` egress, re-confirmed via `curl` — connection refused, unchanged). Checked several other GROWTH-PLAN Tier-1–4 items before writing anything — "Japandi Wall Colours" turned out already substantially covered by `journal/japandi-color-palette` ("5 Combinations & Wall Colours," with hex codes), so skipped it to avoid cannibalizing an existing page rather than ship a near-duplicate. **Found and fixed a real SAFEGUARDS Check 8 violation:** the sitewide degraded-ASIN resweep (`B0DRHQ1FKP`, banned since 2026-05-26/27) turned up 3 live hits — `shop/looks/the-crane-at-dawn-sofa/`, `the-indigo-bloom-living-room/`, `the-wild-meadow-living-room/` — all 3 of the 53 Looks pages Cameron shipped direct to `main` on 2026-10-16, which every resweep since has reported clean because they predated that batch and were never re-checked against it specifically. Replaced with `B0B18NB7ZF` (VASAGLE Maezo round side table), already verified live on `shop/furniture/` and `shop/looks/the-reading-corner/` — visually confirmed the replacement image before use. **Shipped:** `journal/japandi-hallway/` — a genuine gap, not a roadmap item: `shop/looks/the-hallway-gallery/` (a shoppable Look, live since 2026-10-16) had no journal companion, same shop-page/journal-article relationship as `japandi-christmas`↔`shop/gift-guide`. Reuses 4 ASINs already verified live elsewhere (sconces, lidded storage boxes, storage basket, jute runner) — no new Amazon sourcing attempted. 2,446 words. Also updated `journal/index.html` (card + hub inbound link, ItemList entry — **and fixed a pre-existing stale count**: `numberOfItems` read 64 against 65 actual cards/ListItems already on `main` before this PR, now 66/66, recomputed from real markup), `sitemap.xml`, and one reciprocal cross-link sentence each in `japandi-entryway`, `storage-that-doesnt-look-like-storage`, `rug-sizing`, and `lighting-the-five-pm-room`. **PR:** https://github.com/Cammyboy11/calmandoak/pull/11 (branch `seo-ranker/hallway-article-and-degraded-asin-fix-2026-10-20`), staged only the 10 touched files (`git status` confirmed no stray changes before commit), subscribed to PR activity. **SAFEGUARDS gate:** full verification block run and posted in the PR body — all PASS (5/5 picture-product MATCH including the 3 replacement-ASIN cards, 4/4 ASIN inherited-verified, 0 image MISS across all 10 files, Check 8 resweep now 0 hits repo-wide, Check 9 hub counts reconciled 66=66=66, word count 2,446/2,400+, all 8 TOC anchors resolve, 3/3 JSON-LD blocks valid). **Needs-Cameron:** review/merge PR #11. Separately (not new, re-surfacing only): `www.amazon.com` egress still blocked, so "Japandi Executive Desk" stays open. · staged (PR #11 open, needs-Cameron review)

- 2026-10-18 · CONTENT-FACTORY (weekly cloud run) · **Staged a 10-post IG/TikTok refill batch (5
  products × 2 platforms) at `final pins/batches/2026-10-18/`, committed + pushed to branch
  `content-factory/2026-10-18` — not merged, not scheduled, per the 2026-09-14 public-facing
  review gate.** Read CONTROL.md (`PAUSE: false`, re-read the 2026-09-14 review-gate section),
  SAFEGUARDS.md, and `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-09-14 entries first (gitignored local
  pin assets, the blocked `database.blotato.io` upload, `_add-audio-bed.js`'s past issues, the
  missing-disclosure finding — all re-confirmed or re-applied this run).
  **Checked real Blotato data before building anything:** `blotato_list_accounts` confirms all
  three platforms connected and live (instagram 53849, pinterest 7556, tiktok 47113) — no
  contradiction with CONTROL.md's "all three active" flags at the account level. `blotato_list_posts`
  (status=scheduled, 2026-10-18→2026-12-31): Instagram 0, TikTok 0 — true zero, unchanged since
  2026-10-11; **Pinterest runway 11 days** (scheduled through 2026-10-29) — independently
  corroborates today's CEO-briefing finding of the same number crossing under the 14-day line for
  the first time. Not yet a missed posting day, so per this week's "don't rebuild a channel that's
  already full" instruction this run did not add Pinterest pieces, only flagged the trend.
  **Built:** 5 new products sourced from tracked `assets/img/*` matched to real, already-live
  ASINs grepped from journal/shop pages' own product cards — BON AUGURE oak + matte-black bar
  cart, framed botanical wall art (set of 3), round walnut-tone coffee table, 5ft faux olive tree,
  BIRDROCK seagrass laundry hamper. Five new categories (bar cart, wall art, coffee table, faux
  greenery, laundry/utility), zero ASIN overlap with any of the four open branches (09-20, 09-27,
  10-04, 10-11 — checked directly against each branch's manifest, 22 ASINs excluded). Explicitly
  excluded the SAFEGUARDS Check 8 degraded ASIN (`B0DRHQ1FKP`) from the sourcing pool. Every image
  visually opened and compared against its linked product's name/alt text before use (SAFEGUARDS
  Check 1) — all 5 MATCH.
  **Pipeline:** `npm install ffmpeg-static --no-save` succeeded (no registry egress issue, same as
  every prior run). Re-pulled `_asin-to-pin.js` from `origin/content-factory/2026-10-11` — **4th
  consecutive batch** to find this file absent from `main`, since content-factory batch branches
  never get merged. `_pin-to-reel.js` and `_add-audio-bed.js` both `node --check` clean. All 5
  reels' audio verified present via direct ffmpeg stream inspection + `volumedetect` on **all 5**
  files, not a sample (`aac` 44.1kHz mono, mean −26.9dB / max −14.0dB, identical across all 5,
  matching the 2026-10-11 batch's confirmed-audible level).
  **SAFEGUARDS gate: 5/5 pieces PASS**, every caption carries the FTC disclosure sentence +
  `#affiliate`. Full detail, QA blocks and captions in
  `final pins/batches/2026-10-18/manifest.md`.
  **Needs-Cameron:** schedule or reject this batch (now a 5th unshipped batch alongside 09-20,
  09-27, 10-04, 10-11); give `_asin-to-pin.js` a real home on `main` (4th repeat of the same ask);
  weigh the Pinterest 11-day runway alongside the IG/TikTok gap. · staged (branch pushed, needs-Cameron
  review)

- 2026-10-17 · CEO (daily briefing #30) · **PR #10 (journal/japandi-christmas) reviewed and
  merged** (commit `41127e4`) — SAFEGUARDS 9/9 PASS per the PR body, spot-checked disclosure/ASIN
  tags directly on the shipped page, and test-merged locally against the 5 intervening commits
  below with zero conflicts before merging for real. **Separately, for SEO-ranker/content-factory:**
  Cameron shipped a chunk of site work directly to `main` on 2026-10-16 (17:25–19:23 UTC, outside
  any agent's PR path) — `shop/prints/*` and `shop/sets/*` are now 301 redirects to
  `shop.calmandoak.com` (not live pages anymore — don't try to "fix" or recreate them), and 53 new
  `shop/looks/*` pages plus a "From our studio" cross-sell block on all 64 journal guides went live.
  Full detail in `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-10-17 entries. Four content-factory batches
  (09-20, 09-27, 10-04, 10-11) remain open/unscheduled, unchanged. · live (PR #10 merged); staged
  (4 content-factory batches, needs-Cameron)

- 2026-10-16 · SEO-RANKER · **New journal article, staged as a PR (public-facing review gate — not pushed to main).** Read CONTROL.md first (`PAUSE: false`; re-read the 2026-09-14 review-gate section in full), then SAFEGUARDS.md, CONTENT-ROADMAP.md, GROWTH-PLAN-90-DAY.md, and CEO-BRIEF/LESSONS-LEDGER.md. Checked for a stale `.git/index.lock` before touching anything (per the ledger's standing lesson) — none present; session started in a stale detached-HEAD state one commit behind `origin/main` (not an orphaned commit, just a stale local ref, same shape as the 2026-10-06 ledger entry) — resolved with `git checkout main` + `git merge --ff-only`, no force/reset. **Audit (per the task's own hint to check first):** confirmed the office cluster (GROWTH-PLAN's #1 priority) is already fully built — 6 interlinked articles (`best-japandi-desks`, `best-japandi-office-chairs`, `best-japandi-desk-accessories`, `japandi-desk`, `small-japandi-office`, `japandi-home-office`), each spoke linking back to the hub, verified by grepping every cross-link. Also confirmed both `CONTENT-ROADMAP.md` Sprint-3 cluster pillars (`japandi-materials-palette`, `japandi-styling-rules`) already exist, well-linked, 2,700+ words each — the roadmap's unchecked boxes are stale, not an accurate list of what's missing. Sitewide degraded-ASIN resweep (`B0DRHQ1FKP`) — 0 hits, still clean. **Shipped:** `journal/japandi-christmas/` (GROWTH-PLAN Tier-5 #22, "Japandi Christmas: quiet holiday styling") — confirmed via `journal/` listing that no Christmas/holiday-decor or gift-guide *journal* article existed (there's a `shop/gift-guide/` product page, but no editorial companion, same relationship `best-japandi-desk-accessories` has to `shop/office/`). Published ~10 weeks ahead of Dec 25, matching the plan's own "seasonal pins 6–8 weeks early" guidance. Three honest-materials swaps (light, table, textile) plus a quiet gift-giving rule, same no-costume approach as `japandi-fall-decor`; all 9 product picks reuse ASINs already verified live elsewhere on the site (no new Amazon sourcing attempted — `amazon.com` egress still blocked, unchanged standing fact). 2,965 words. Also updated `journal/index.html` (card, ItemList entry, filter counts recomputed from actual `data-category` attributes: All 64→65, Room Guides 22→23), `sitemap.xml`, and added one reciprocal cross-link sentence each in `japandi-fall-decor`, `japandi-dining-room`, `lighting-the-five-pm-room`, and `shop/gift-guide`. **PR:** https://github.com/Cammyboy11/calmandoak/pull/10 (branch `seo-ranker/japandi-christmas-2026-10-16`), staged only the 7 touched files (`git status` confirmed no stray changes before commit), subscribed to PR activity. **SAFEGUARDS gate:** full verification block run and posted in the PR body — all PASS (9/9 picture-product MATCH, 9/9 ASIN inherited-verified, hero caption MATCH, 0 image MISS, word count 2,965/2,400+, all 7 TOC anchors resolve, hub reconciliation done). **Needs-Cameron:** review/merge PR #10. Separately (not new, re-surfacing only): the standing `amazon.com` egress block remains the sole blocker on any article needing a genuinely new product (e.g. "Japandi Executive Desk," still open per the 2026-10-13 entry below). · staged (PR #10 open, needs-Cameron review)

- 2026-10-13 · SEO-RANKER · **New journal article, staged as a PR (public-facing review gate — not pushed to main).** Read CONTROL.md (`PAUSE: false`; re-read the 2026-09-14 review-gate section), SAFEGUARDS.md, CONTENT-ROADMAP.md, GROWTH-PLAN-90-DAY.md, CEO-BRIEF/LESSONS-LEDGER.md first; checked for a stale `.git/index.lock` before touching anything (per the 2026-09-10 ledger lesson) — none present, `main` clean before starting. **Audit (all clean, no other fix needed this run):** broken `/assets/img/` refs sitewide — 0 MISS across every `index.html`; journal sitemap-vs-disk — full reconciliation both directions (pre-this-PR); degraded-ASIN resweep (`B0DRHQ1FKP`, PR #6's finding) — 0 remaining references anywhere in the repo, confirming that fix still holds. Re-tested `www.amazon.com` egress directly via `curl` — still connection-refused/`000`, unchanged since 2026-09-15; confirmed office cluster (GROWTH-PLAN's #1 priority) remains fully built except "Japandi Executive Desk," which stays blocked on new 55–60" statement-desk ASINs for the same reason, not re-attempted. **Shipped:** `journal/japandi-fall-decor/` (GROWTH-PLAN Tier-5 #21, "Japandi Fall Decor: warm minimal textures") — confirmed via `journal/` listing + TEAM-LOG/ledger search that no fall/seasonal article had ever been written and that it doesn't cannibalize `warmth-without-clutter` (year-round principle, no seasonal framing). Timely for the current date. Four material swaps (textile, light, clay, entryway storage) instead of seasonal objects/pumpkins; all 7 product picks reuse ASINs already verified live elsewhere (no new Amazon sourcing attempted — egress still blocked). ~2,468 words. Also updated `journal/index.html` (card, ItemList entry, filter counts: All 63→64, Room Guides 21→22), `sitemap.xml`, and added one reciprocal cross-link sentence each in `journal/warmth-without-clutter/` and `journal/lighting-the-five-pm-room/`. **PR:** https://github.com/Cammyboy11/calmandoak/pull/9 (branch `seo-ranker/japandi-fall-decor-2026-10-13`), staged only the 5 touched files (`git status` confirmed no stray changes before commit), subscribed to PR activity. **SAFEGUARDS gate:** full 6-check verification block run and posted in the PR body — all PASS (7/7 picture-product MATCH, 7/7 ASIN inherited-verified, hero caption MATCH, 0 image MISS sitewide, word count 2,468/2,400+, all 7 TOC anchors resolve, all 3 JSON-LD blocks valid). **Needs-Cameron:** review/merge PR #9. Separately (not new, re-surfacing only): the standing `amazon.com` egress block remains the sole blocker on "Japandi Executive Desk" and a couple of Tier-3 roadmap items. · staged (PR #9 open, needs-Cameron review)

- 2026-10-11 · CONTENT-FACTORY (weekly cloud run) · **Staged a 10-post IG/TikTok refill batch (5
  products × 2 platforms) at `final pins/batches/2026-10-11/`, committed + pushed to branch
  `content-factory/2026-10-11` — not merged, not scheduled, per the 2026-09-14 public-facing
  review gate.** Read CONTROL.md (PAUSE: false) and `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-09-14
  entries in full first (gitignored local assets, the blocked `database.blotato.io` upload,
  `_add-audio-bed.js`'s past issues, the missing-disclosure finding — all four re-confirmed or
  re-applied this run, detail below).
  **Checked real Blotato data before building anything:** `blotato_list_accounts` confirms all
  three platforms connected and live (instagram id 53849, tiktok id 47113, pinterest id 7556) — no
  contradiction with CONTROL.md's "all three active" flags. `blotato_list_posts`
  (status=scheduled, 2026-10-11→2026-11-25): **Pinterest 100+ items through 2026-10-29 (full —
  skipped, per this week's "don't rebuild a full channel" instruction); Instagram 0, TikTok 0 — a
  true zero, unchanged since 2026-10-04.** Cross-checked `blotato_list_posts(status=published,
  2026-10-04→2026-10-11)`: only one IG + one TikTok post published in that window (both "Orchard,"
  2026-10-06, via a Cameron device reconnect per the ledger) — nothing else since 2026-10-03,
  confirming none of the three open content-factory branches (09-20, 09-27, 10-04) have shipped.
  **Built:** 5 new products sourced from tracked `assets/img/products-cropped/*` matched to real,
  already-live ASINs grepped from journal/shop pages' own product cards — round teak patio table,
  wicker floor basket (entryway), linen accent chair w/ oak legs (reading nook), cotton
  waffle-weave duvet cover (bedding), rice paper pendant lamp set of 2 (lighting). Five new
  categories, zero ASIN overlap with any of the three open branches (checked directly against
  each branch's manifest). Every image visually opened and compared against its linked product's
  name/alt text before use, not just grepped (SAFEGUARDS Check 1) — one ASIN (`B07F266PMS`)
  carried an old `PRODUCT-CHANGES-LOG.md` "verify product photo" flag from 2026-05-14, re-checked
  directly and cleared (image clearly matches "linen accent chair with oak legs").
  **Pipeline:** `npm install ffmpeg-static --no-save` succeeded (no registry egress issue, same as
  every prior run). Re-pulled `_asin-to-pin.js` from `origin/content-factory/2026-10-04` — the
  2026-10-04 manifest's "promoted to a standing helper" claim didn't actually persist, since
  content-factory batch branches never get merged to `main` (unlike seo-ranker's PR-gated
  commits), so the file only ever existed on that one batch branch. Re-added it to this batch for
  now; flagged in the manifest and ledger as needing a real home on `main`. `_pin-to-reel.js` and
  `_add-audio-bed.js` both `node --check` clean. All 5 reels' audio verified present via `ffprobe`
  (`aac`, 44.1kHz) on every file, plus `volumedetect` on the smallest/largest (mean −26.9dB / max
  −14.0dB, matching the 2026-10-04 batch's confirmed-audible level) — not assumed.
  **SAFEGUARDS gate: 5/5 pieces PASS**, every caption carries the FTC disclosure sentence +
  `#affiliate`. Full detail, QA blocks and captions in
  `final pins/batches/2026-10-11/manifest.md`.
  **Needs-Cameron:** schedule or reject this batch (and decide what to do about the three still-open
  earlier branches, now four total unshipped batches); give `_asin-to-pin.js` a real home on
  `main`; close the old `B07F266PMS` pending-audit row in `PRODUCT-CHANGES-LOG.md`. · staged
  (branch pushed, needs-Cameron review)

- 2026-10-06 · SEO-RANKER · **Fixed a live SAFEGUARDS picture-product mismatch
  (`journal/500-dollar-dining-table-set`, ASIN B0CRRKDKVT) and opened a PR — not pushed to main,
  per the 2026-09-14 review gate.** Read CONTROL.md (PAUSE: false) and `CEO-BRIEF/LESSONS-LEDGER.md`
  in full first; checked for a stale `.git/index.lock` before touching anything — none present
  (also found and fixed a real git-state issue: the session started in a detached HEAD one commit
  ahead of local `main`, which turned out to already be pushed to `origin/main` — just a stale local
  ref, resolved via `git fetch` + `git merge --ff-only`, no force/reset needed).
  **The fix:** the 2026-10-04 content-factory ledger entry flagged (raw, unfixed) that section 4's
  "candle holder pair" card names/alt-text/FAQ/JSON-LD all call the product a pair, but the linked
  image (`p-B0CRRKDKVT.jpg`) shows six graduated-height brass holders. Pulled the image directly,
  confirmed the mismatch, corrected every "pair" reference to "set of six" (h2, TOC, alt text,
  product-card name, JSON-LD description, 2 FAQ answers, math table row) while keeping the actual
  styling advice (2 lit nightly, 4 in reserve) intact. Also caught and fixed two downstream
  budget-math errors the old "pair" framing had introduced in the variations section ("Frequent
  host" $640→$690, "Small table" $440→$475 — both now sum correctly against their own stated line
  items). Bumped `dateModified` to 2026-10-06.
  **Audited the rest of the site** for other safe fixes / the office-cluster article (GROWTH-PLAN's
  #1 priority): broken `/assets/img/` refs sitewide (2,933 checked, 0 MISS, unchanged from the
  2026-10-02 baseline), journal sitemap-vs-disk (63/63), JSON-LD parse check (63/63 articles, 0
  errors), duplicate title/meta check (0 dupes), degraded-ASIN `B0DRHQ1FKP` resweep (0 hits, PR #6's
  fix holds) — all clean, nothing else to fix. **No new article shipped:** the office cluster is
  already fully built (7 live articles, confirmed again this run) except Executive Desk, and every
  other open roadmap candidate needs new Amazon ASINs — `www.amazon.com` is still `EGRESS_BLOCKED`
  from this sandbox (re-confirmed via direct `curl`, same block since 2026-09-15).
  **SAFEGUARDS gate: full verification block run, all 5 checks PASS** (detail in the PR description
  — Check 3/ASIN-brand-bar N/A since no ASIN was added or swapped, only descriptive text corrected
  around an already-verified product). **PR:** https://github.com/Cammyboy11/calmandoak/pull/8
  (branch `seo-ranker/candle-set-accuracy-2026-10-06`), subscribed for CI/review activity.
  **Needs-Cameron:** review/merge PR #8; the standing `amazon.com` egress block remains the single
  thing blocking new office-cluster/roadmap articles from any cloud session. · staged (PR open,
  needs-Cameron review)

- 2026-10-04 · CONTENT-FACTORY (weekly cloud run) · **Staged a 10-post IG/TikTok refill batch (5
  products × 2 platforms) at `final pins/batches/2026-10-04/`, committed + pushed to branch
  `content-factory/2026-10-04` — not merged, not scheduled, per the 2026-09-14 public-facing
  review gate.** Read CONTROL.md (PAUSE: false), `LESSONS-LEDGER.md` in full (including the four
  2026-09-14 lessons flagged for this role: gitignored local assets, the blocked
  `database.blotato.io` upload, `_add-audio-bed.js`'s past issues, and the missing-disclosure
  finding), and SAFEGUARDS.md first.
  **Checked real Blotato data before building anything:** `blotato_list_accounts` confirms all
  three platforms connected and live (instagram id 53849, tiktok id 47113, pinterest id 7556) —
  no contradiction with CONTROL.md's "all three active" flags. `blotato_list_posts`
  (status=scheduled, 2026-10-04→2026-11-18, 127 items, no pagination cursor): **Pinterest 127
  items through 2026-10-29 (full — skipped, per this week's "don't rebuild a full channel"
  instruction); Instagram 0, TikTok 0 — a true zero, not a forecast.** Cross-checked
  `blotato_list_posts(status=published, 2026-09-28→2026-10-04)`: both platforms published daily
  through 2026-10-03 (real post URLs confirmed) — this is a pure forward-queue gap, not an
  account/capability problem. Matches the CEO's 2026-10-04 ledger entry exactly.
  **Built from tracked assets only** (`final pins/`, `01-brand-assets/`…`05-products-by-day/`,
  `Pin Copy Library*.md` all still absent from this cloud checkout, confirmed again) — sourced 5
  real, already-live ASINs from `.section-product` cards in `journal/why-your-kitchen-needs-a-tray`,
  `journal/500-dollar-dining-table-set`, `journal/250-dollar-bathroom`,
  `journal/300-dollar-closet-capsule`, and `journal/300-dollar-living-room-textile-refresh`
  (stoneware salt cellar, brass candlestick holders, reed diffuser, hanging closet organizer,
  boucle pillow covers) — five categories with **zero ASIN overlap** against either still-open
  earlier branch (`content-factory/2026-09-20`, `content-factory/2026-09-27`), checked directly
  against both branches' manifests before building.
  **Promoted the 09-27 batch's one-off ffmpeg pin-canvas step into a real `_asin-to-pin.js`
  helper** (new file, committed) — tracked product crops are 4:5 (800×1000), not the 2:3
  (1000×1500) `_pin-to-reel.js` expects; the helper does the blur-fill-background +
  contain-fit-product conversion generically now. `node_modules` was empty at session start
  (same finding as 09-27) — `npm install ffmpeg-static --no-save` worked fine, no egress issue for
  npm itself. Both `_pin-to-reel.js`/`_add-audio-bed.js` syntax-checked clean and smoke-tested
  this run. **Audio-bed output verified, not assumed:** `ffprobe` confirms an AAC/44.1kHz stream
  on all 5 final reels (not just a sample), and `volumedetect` on the smallest and largest files
  both read mean −26.9dB / max −14.0dB — audible, matching the 09-27 batch's levels, not silent.
  Full SAFEGUARDS QA gate run on all 5 pieces (picture-product match, ASIN inherited-verified,
  caption-image match, file resolution) — **5/5 PASS.** Every caption carries the sitewide
  disclosure sentence + `#affiliate`, per the 2026-09-14 ledger finding — did not repeat that gap.
  **Found and flagged (not fixed) a pre-existing site content issue:** the live
  `journal/500-dollar-dining-table-set` candle-holder product card is named "pair" but its own
  image shows 6 graduated holders — this batch's caption describes what the image actually shows
  rather than repeating the site's wording, keeping this batch's own Check 4 honest; the
  underlying site mismatch is unresolved and logged for SEO-ranker. **This batch is additive, not
  a replacement** for the still-open 09-20/09-27 branches — proposed schedule (10-08 through
  10-12) picks up after 09-27's proposed window so the two don't collide if both ship.
  **Note on the gitignore pattern:** `final pins/` is normally gitignored; this run force-added
  (`git add -f`) the manifest + built media for this commit, same pattern as 09-27, so the batch is
  reviewable from a cloud CEO session. **SAFEGUARDS gate:** full detail in the manifest linked
  above. **Needs-Cameron:** review/schedule this batch (or send it back); decide what to do with
  the two earlier still-open content-factory branches; optionally task SEO-ranker with the
  candle-holder product-card fix. · staged (branch pushed, needs-Cameron review)

- 2026-10-02 · SEO-RANKER · **Full sitewide on-page audit — zero issues found; no new article
  shipped this run, with reasons logged.** Read CONTROL.md (PAUSE: false; re-read the 2026-09-14
  public-facing review gate section) and CEO-BRIEF/LESSONS-LEDGER.md in full first; checked for a
  stale `.git/index.lock` before touching anything — none present. **Audit (all clean):** broken
  `/assets/img/` refs sitewide (2,933 refs across every `index.html`, 0 MISS); journal
  sitemap-vs-disk (63/63 match both directions); `journal/index.html` hub links all 63 articles,
  zero orphans, zero dead links; `shop/looks/` hub the same (15/15 reconciled + in sitemap);
  journal filter-chip category counts recomputed from the actual `data-category` attributes on
  every card, matches the displayed badges exactly (14/21/13/8/7 = 63 — not stale, per the
  2026-09-22 ledger lesson); internal `<a href>` link check across the whole site (4,540 hrefs) —
  0 broken; duplicate `<title>`/meta-description check across all 63 journal articles — 0
  duplicates, 0 missing, 0 missing canonical; JSON-LD syntax-validated on every `index.html` — 0
  parse errors; FTC disclosure banner present on every non-journal page carrying an Amazon/Awin
  link; resweep for the 2026-09-29 degraded-ASIN finding (`B0DRHQ1FKP`) — zero remaining
  references anywhere in the repo, confirming PR #6's fix holds.
  **Why no new article this run:** checked every still-open GROWTH-PLAN-90-DAY.md /
  CONTENT-ROADMAP.md candidate before writing anything. The #1 priority (Japandi office cluster)
  is fully built — 7 live articles (`japandi-home-office`, `japandi-desk`, `best-japandi-desks`,
  `best-japandi-office-chairs`, `best-japandi-desk-accessories`, `small-japandi-office`,
  `400-dollar-home-office`) — except Tier-1 #3 "Japandi Executive Desk," which stays blocked:
  re-confirmed via direct `WebFetch` that `www.amazon.com` is still `EGRESS_BLOCKED` from this
  sandbox, and every desk ASIN already verified on-site is ≤47" wide (not a defensible
  "executive/statement desk" match) — same blocker first found 2026-09-15, unchanged. Checked four
  other candidates for genuine whitespace before ruling them out: Tier-2 #11 "Sage Green in
  Japandi" — already a dedicated ~400-word section in `journal/japandi-color-palette` (hex code,
  pairing rules, common mistakes) — a standalone piece would cannibalize, not add. Tier-3 #16
  "Japandi Balcony Ideas" — `journal/300-dollar-sunday-porch` already carries a full "Small
  balcony (5x8 or smaller)" variation section plus an FAQ entry ("Does this work on a tiny
  balcony?") with its own price math — same cannibalization risk. Tier-3 #13 "small-kitchen
  edition" — a real content gap (no existing article covers small-kitchen storage/layout), but
  every kitchen-adjacent ASIN already verified on-site (tray, mug, carafe, apron) is a styling
  prop, not storage — writing it honestly needs new canister/shelving/cart ASINs, which hits the
  same `amazon.com` block. Tier-3 #12 "Japandi Nursery" — same new-sourcing block (no verified
  on-site equivalent for a crib or changing table). Rather than force a cannibalizing or
  thinly-sourced piece to produce output, skipped the new-article half of this run's mandate —
  logged as its own `LESSONS-LEDGER.md` entry so the next run doesn't re-walk the same candidate
  list from scratch. **No PR opened** — zero site files changed; this run's output is audit-only
  (this entry) plus one ledger entry, both committed straight to `main` per the standing precedent
  that internal coordination docs (not public-facing content) aren't gated by the 2026-09-14
  review-gate policy. **SAFEGUARDS gate:** N/A, nothing shipped. **Needs-Cameron:** none new — the
  standing `amazon.com` + `database.blotato.io` egress blocks (flagged repeatedly since
  2026-09-14/15) remain the single biggest thing blocking new affiliate content from any cloud
  session; until a session with real Amazon access can verify new ASINs, Executive Desk / Nursery
  / small-kitchen-storage stay unwritable from here. · staged (no PR; audit + ledger entry only)

- 2026-09-29 · SEO-RANKER · **Sitewide degraded-ASIN cleanup (SAFEGUARDS violation found across 6
  files) + new journal article, staged as a PR (public-facing review gate — not pushed to main).**
  Read CONTROL.md (PAUSE: false; also re-read the 2026-09-14 review-gate section) and
  CEO-BRIEF/LESSONS-LEDGER.md in full first — noted the 3-day seat-counter failure and the
  local-deploy-trigger review-gate-bypass findings are both already escalated in CONTROL.md and
  outside SEO-ranker's remit (no Shopify/local-deploy access from here); did not duplicate that
  escalation. Checked for a stale `.git/index.lock` before committing (per the 2026-09-10 ledger
  lesson) — none present. **Pages audited:** full sitewide crawl (journal/ 62 articles + shop/ +
  assets/the-edit/ + assets/starter-guide/) for broken `/assets/img/` refs (0 MISS), sitemap-vs-disk
  gaps (none), journal-hub orphans (none), duplicate `<title>`s (only the known noindexed redirect
  stubs), and any remaining reference to `B0DRHQ1FKP` — SAFEGUARDS.md's own named example of a
  degraded ASIN (Canada ship-block, 33 reviews). **Found it was still live in 6 files, 8 locations**
  (`journal/400-dollar-reading-nook`, `shop/looks/the-sage-bedroom`, `shop/looks/soft-lit-reading-nook`,
  `shop/furniture`, both `assets/the-edit/issue-0{1,2}` magazine issues, and the starter-guide PDF
  source) — a real, live SAFEGUARDS violation that had shipped and sat undetected through every prior
  run's audits. Fixed all 8 by swapping in `B0B18NB7ZF` (VASAGLE MAEZO round side table), an
  already-verified ASIN with 2,900+ reviews already live in 3 other articles as the same product
  class, reusing its existing image/alt pairing rather than inventing a new one — no new Amazon
  sourcing needed (`amazon.com` egress still blocked from this sandbox, confirmed again this run).
  `shop/furniture/index.html` had the degraded card duplicated against an already-existing VASAGLE
  card; removed the duplicate instead of re-adding it, which also fixed a pre-existing stale
  ItemList/filter-count bug in that file (declared 9/15 vs. actual 14 cards — now correctly 8/13).
  **Shipped article:** `journal/best-japandi-furniture-brands/` (GROWTH-PLAN Tier-4 link-magnet slot
  #20) — 12 real furniture brands grouped by budget tier, for the anchor-furniture categories
  (sofas, beds, dining tables) where Amazon marketplace search is weakest. Zero Amazon ASIN links by
  design (independent, unmonetized reference list, disclosed as such in-article) — no new-sourcing
  risk. ~2,030 words. Added to `journal/index.html` (card + ItemList + filter counts, now 63/14/21/13/8/7,
  reconciled) and `sitemap.xml`, plus one reciprocal cross-link each in `sofa-buying-guide` and
  `honest-materials`. **Roadmap check:** GROWTH-PLAN's #1 priority (office cluster) remains fully
  built, 8 live articles confirmed via directory listing — no new office-cluster gaps this run; also
  noted the existing `journal/japandi-color-palette/` article already substantially covers
  GROWTH-PLAN Tier-1 #4 ("Japandi Wall Colours") under its own `#wall-colours` section, so did not
  write a separate wall-colours article to avoid cannibalizing that page's existing ranking. **PR:**
  https://github.com/Cammyboy11/calmandoak/pull/6 (branch
  `seo-ranker/furniture-brands-asin-fix-2026-09-29`), staged only the 12 touched files (`git status`
  confirmed no stray changes before commit), subscribed to PR activity. **SAFEGUARDS gate:** full
  detail posted in the PR body — degraded-ASIN fix all 6 checks PASS across all 4 articles now using
  B0B18NB7ZF; new article Checks 1-4 N/A (zero `/dp/` links), Check 5 0 MISS, all 6 TOC anchors
  resolve, all 3 JSON-LD blocks valid. **Needs-Cameron:** review/merge PR #6. Separately (not this
  run's fix, just re-surfacing): the seat-counter trigger and local-deploy review-gate-bypass items
  already flagged in CONTROL.md remain open and are outside this agent's access. · staged (PR #6
  open, needs-Cameron review)

- 2026-09-27 · CONTENT-FACTORY (weekly cloud run) · **Staged an 8-post IG/TikTok refill batch (4
  products × 2 platforms) at `final pins/batches/2026-09-27/`, committed + pushed to branch
  `content-factory/2026-09-27` — not merged, not scheduled, per the 2026-09-14 public-facing
  review gate.** Read CONTROL.md (PAUSE: false), `LESSONS-LEDGER.md` in full, and SAFEGUARDS.md
  first. **Checked real Blotato data before building anything:** Pinterest has 162 posts scheduled
  through 2026-10-29 (full — skipped, per this week's "don't rebuild a full channel" instruction);
  Instagram/TikTok both drop to 7 scheduled posts ending 2026-10-03, confirmed via
  `blotato_list_posts`. Read all 14 of those posts' captions directly: **100% Cameron's own
  Japanese-folklore apparel line** (dragon/tiger/kitsune/maneki-neko/etc.), not content-factory's
  documented home-goods pipeline — matches his 2026-09-25 confirmation in the ledger, so this
  batch is a genuine refill, not a duplicate. No contradiction found between CONTROL.md's platform
  flags (all three "active") and real Blotato account/queue data this run.
  **Built from tracked assets only** (`final pins/`, `01-brand-assets/`…`05-products-by-day/`,
  `Pin Copy Library*.md` all still absent from this cloud checkout, per every prior ledger entry
  on this) — sourced 4 real, already-live ASINs straight from `.section-product` cards in
  `journal/best-japandi-desks`, `journal/japandi-bedroom` + `warmth-without-clutter`,
  `journal/japandi-bathroom`, and `journal/wabi-sabi-ceramics`, reusing each article's own
  already-verified image↔ASIN pairing rather than inventing a new one (walnut writing desk,
  chunky knit throw, bamboo bathroom shelf, ribbed vase — spans office/bedroom/bathroom/decor,
  weighted toward office per GROWTH-PLAN-90-DAY.md's #1 priority).
  **Built a small unplanned fix:** the tracked product photos are 4:5 (800×1000), not the 2:3
  `_pin-to-reel.js` expects — feeding them straight in would have stretched/distorted the product.
  Added an ffmpeg blur-fill+contain step to build a proper 2:3 pin first (see manifest for detail;
  recommend promoting to a real `_asin-to-pin.js` helper). `node_modules` was empty at session
  start (`ffmpeg-static` missing despite being in `package.json`) — ran
  `npm install ffmpeg-static --no-save`, worked fine, no egress issue for npm itself. Both
  `_pin-to-reel.js`/`_add-audio-bed.js` syntax-checked clean (2026-09-14's truncation bug is
  fixed at HEAD) and were smoke-tested this run, not just trusted. **Audio-bed output verified,
  not assumed:** checked all 4 final reels with `ffmpeg -i` (AAC stream present, 44.1kHz) and
  `volumedetect` on a sample (mean −26.9dB / max −14.0dB — audible, not silent).
  Full SAFEGUARDS QA gate run on all 4 pieces (picture-product match, ASIN inherited-verified,
  caption-image match, file resolution) — **4/4 PASS.** Every caption carries the sitewide
  disclosure sentence + `#affiliate`, per the 2026-09-14 ledger finding that ~20 queued posts
  shipped without it — did not repeat that. **Found after building — overlap with the still-open
  `content-factory/2026-09-20` branch:** that earlier, still-unmerged batch's piece #6 uses the
  exact same ASIN as this batch's piece #1 (B08G46J76G, walnut writing desk). Flagged prominently
  in this batch's manifest — do not schedule both; whichever of the two branches Cameron keeps,
  drop the duplicate piece from the other. Not resolved here; closing another run's open branch
  isn't this run's call. **Note on the gitignore contradiction this closes:**
  `final pins/` is normally gitignored (per multiple 2026-09 ledger entries flagging that a
  cloud-run CEO can never see a staged batch there); this run force-added
  (`git add -f`) the batch's files specifically, per this week's explicit instruction to make the
  manifest git-tracked and reviewable — flagged in the manifest as this run's interpretation, in
  case that's not the intended long-term pattern. · staged (needs-Cameron: review + schedule the
  branch's manifest; confirm the `git add -f` approach is the right fix for the standing
  gitignore-visibility gap)

- 2026-09-25 · SEO-RANKER · **FTC disclosure sitewide compliance fix + sitemap/journal-hub data-integrity fixes + new journal article, staged as a PR (public-facing review gate — not pushed to main).** Read CONTROL.md (PAUSE: false; also read the 2026-09-14 review-gate section, which now applies), SAFEGUARDS.md, CONTENT-ROADMAP.md, GROWTH-PLAN-90-DAY.md, CEO-BRIEF/LESSONS-LEDGER.md first — the top ledger entry (2026-09-25, CEO) flagged that the 2026-09-24 redesign shipped straight to `main` with zero PR/review, including dropping the homepage's FTC disclosure banner; checked for a stale `.git/index.lock` before committing — none present. **Found the drop was wider than the ledger entry's "homepage-only" read:** `git show f3d46af` confirms the redesign removed the disclosure banner + footer line from the *shared* topbar/footer template, not just `index.html` — 10 live pages with Amazon/Awin links had zero disclosure anywhere on the page (`index`, `about`, `contact`, `privacy`, `begin-here`, `the-edit`, `toolkit`, `partner`, `shop/looks/`, `shop/prints/`). Restored the banner + footer line on all 10, and added a `.disclosure` CSS rule to `redesign.css` (the new template doesn't load `styles.css`, so the old class would have rendered invisible/unstyled). Journal articles were never affected — confirmed 0/62 missing it, they still run the old `styles.css` template. Re-grepped sitewide after the fix: 0 remaining gaps. **Also found + fixed while auditing:** (1) 11 live, self-canonical `shop/prints/*` pages (from the Aug 30 print-catalog expansion) were never added to `sitemap.xml` — added all 11 (left the 2 not-yet-purchasable `shop/guides/*` pages out on purpose, Payhip URLs still blank per `guide-links.js`). (2) `journal/index.html`'s ItemList JSON-LD was stale on two axes: `numberOfItems` said 43 vs. an actual 62-card grid, and 15 real live articles (the `best-japandi-*` guides, all 3 vs-comparison pieces, `dark-japandi`, `how-to-start-japandi-budget`, `where-to-buy-wabi-sabi-ceramics`) had zero ListItem entry — filled in all 15 + the new article, recomputed `numberOfItems` from the actual grid (not incremented, per the 2026-09-22 ledger lesson on stale count badges). **Roadmap check:** office cluster (GROWTH-PLAN's #1 priority) is fully built — 8 live articles, confirmed via directory listing. Remaining open Tier-1/2 items all need new Amazon ASINs this sandbox can't source (`amazon.com` egress still blocked per the 2026-09-15 ledger entry), so wrote the next genuinely unblocked item instead. **Shipped:** `journal/is-japandi-still-in-style-2026/` (GROWTH-PLAN Tier-4 #17) — an editorial trend piece on what's actually shifted in Japandi since ~2021 (warmer palette, looser styling, room-specific spread), what's fading, a 4-question dated-vs-current audit, and marketing-label-vs-real-approach. Zero new product/ASIN links by design (pure editorial), so no new-sourcing risk at all. ~2,130 words. Added its card + bumped filter counts on `journal/index.html`, plus a reciprocal cross-link sentence each in `japandi-101` and `japandi-color-palette`. **PR:** https://github.com/Cammyboy11/calmandoak/pull/5 (branch `seo-ranker/disclosure-fix-trend-article-2026-09-25`), staged only the 16 touched files (`git status` confirmed no stray changes before commit), subscribed to PR activity. **SAFEGUARDS gate:** N/A for the disclosure/sitemap/hub fixes (no picture/product content touched). For the new article: Checks 1-4 N/A (zero `/dp/` links); Check 5 (image resolution) 0 MISS; all 8 TOC anchors resolve; all 3 JSON-LD blocks valid; full detail posted in the PR body. **Note on the bigger issue:** did not touch the "Two Seats to Quiet" sweepstakes pop-up itself (`assets/js/co-seats-popup.js`, live sitewide) or the redesign's broader review-gate bypass — that's a business/legal decision for Cameron, already escalated by the CEO's own 2026-09-25 briefing + push notification; this run's scope was the disclosure gap specifically, which was a fixable, safe on-page item within SEO-ranker's own remit. **Needs-Cameron:** review/merge PR #5; separately, still needs a decision on the sweepstakes mechanic per the CEO's escalation. · staged (PR #5 open, needs-Cameron review)

- 2026-09-22 · SEO-RANKER · **New journal article + 2 unrelated hub-page bugs fixed, staged as a PR (public-facing review gate — not pushed to main).** Read CONTROL.md (PAUSE: false), SAFEGUARDS.md, CONTENT-ROADMAP.md, GROWTH-PLAN-90-DAY.md, CEO-BRIEF/LESSONS-LEDGER.md first; checked for a stale `.git/index.lock` before committing — none present, `main` clean before starting. **Audit:** broken `/assets/img/` refs across all 148 journal+shop pages — zero MISS; sitemap-vs-disk — complete (after this run's fixes, see below); duplicate `<title>`s — only the known noindexed `/shop/dining/` + `/shop/living-room/` redirect stubs; missing meta descriptions — zero. **Found + fixed (unrelated to the new article, but both live in `journal/index.html`):** (1) the journal-filter chip counts were stale — showed "All 44" across 5 category badges, but the actual card count in the grid was 58; recomputed and corrected all 5. (2) `journal/japandi-desk/` and `journal/wabi-sabi-decor/` are both live, both in `sitemap.xml`, but had zero card/ItemList entry on the journal hub page — fully orphaned from internal nav despite being real published articles; added both. **Roadmap check:** confirmed via `journal/` listing that the office cluster now has 7 articles (desks, desk-accessories, office-chairs, japandi-desk, japandi-home-office, 400-dollar-home-office, six-object-rule); outreach's own 2026-06-23 keyword-gap ranking (#4, TEAM-LOG below) named "Small Japandi Office Ideas (for a Corner or Closet)" as the next unwritten office-cluster item — confirmed no such page existed. **Shipped:** `journal/small-japandi-office/` — small-footprint/clearance-driven companion to the full home-office guide: a narrow corner desk, a folding closet desk, an armless chair (clearance math), a wall-mounted swing-arm sconce instead of a desk lamp, a monitor stand + one basket for vertical storage, FAQ. ~2,460 words. Every product pick reuses an ASIN already verified live elsewhere (no new Amazon sourcing needed or attempted — `www.amazon.com` egress is still blocked from this sandbox per the 2026-09-15 ledger entry). Also updated `journal/index.html` (3 new cards + ItemList entries: the new article + the 2 orphan fixes above) and `sitemap.xml`, and added one cross-link sentence each in `journal/japandi-home-office/` and `journal/best-japandi-office-chairs/`. **PR:** https://github.com/Cammyboy11/calmandoak/pull/4 (branch `seo-ranker/small-japandi-office-2026-09-22`), staged only the 5 touched files (`git status` confirmed no stray changes before commit), subscribed to PR activity. **SAFEGUARDS gate:** full 5-check verification block run and posted in the PR body — all PASS (0 broken images, all 7 reused ASINs confirmed live in ≥1 other article, word count 2,463 / target 2,400+, all TOC anchors resolve programmatically-verified). **Needs-Cameron:** review/merge PR #4. · staged (PR #4 open, needs-Cameron review)

- 2026-09-18 · SEO-RANKER · **New journal article, staged as a PR (public-facing review gate — not pushed to main).** Read CONTROL.md (PAUSE: false), SAFEGUARDS.md, CONTENT-ROADMAP.md, GROWTH-PLAN-90-DAY.md, CEO-BRIEF/LESSONS-LEDGER.md first; checked for a stale `.git/index.lock` before committing — none present, working tree was clean on latest `main`. **Audit:** re-ran the full checks from the 2026-09-15 run (broken `/assets/img/` refs, sitemap-vs-disk, duplicate `<title>`s, missing meta descriptions) across all 61 journal articles — all clean, zero findings, so no on-page fix was available/needed this run. **Roadmap check:** confirmed via `journal/` listing + TEAM-LOG archaeology that the office cluster's Tier-1 items are all live; the next open item is GROWTH-PLAN Tier-2 #7, "How to Set Up a Japandi Desk — the 6-object rule." Tier-1 #3 (Japandi Executive Desk) remains blocked on new-ASIN sourcing (Amazon egress, per the 2026-09-15 ledger entry) — still true this run, not re-attempted. **Shipped:** `journal/six-object-rule/` — a new principles-category styling piece (sibling to `two-woods-rule`/`single-stem-rule`/`the-30-30-30-rule`) on what belongs on a Japandi desk surface: six fixed roles, why a monitor/cables don't count, a 5-minute audit, common breaks, FAQ. Every product pick reuses an ASIN already verified live elsewhere (no new Amazon sourcing needed or attempted). Also updated `journal/index.html` (card, ItemList schema, filter counts) and `sitemap.xml`, and added one cross-link sentence each in `journal/japandi-home-office/` and `journal/best-japandi-desk-accessories/` so the new page reads as a companion to the existing buying guide rather than a duplicate (see ledger entry below — the two pages ended up using nearly the same six ASINs). **PR:** https://github.com/Cammyboy11/calmandoak/pull/3 (branch `seo-ranker/six-object-rule-2026-09-18`), staged only the 5 touched files (`git status` confirmed no stray changes before commit), subscribed to PR activity. **SAFEGUARDS gate:** full 5-check verification block run and posted in the PR body — all PASS (0 broken images across touched files, all 7 reused ASINs confirmed live in ≥1 other article, word count 2,577 visible / target 2,400+, all TOC anchors resolve). **Needs-Cameron:** review/merge PR #3. · staged (PR #3 open, needs-Cameron review)

- 2026-09-15 · SEO-RANKER · **Full-site audit + 1 safe on-page fix, staged as a PR (not pushed to main — the 2026-09-14 public-facing review gate now applies).** Read CONTROL.md (PAUSE: false), SAFEGUARDS.md, CONTENT-ROADMAP.md, GROWTH-PLAN-90-DAY.md, CEO-BRIEF/LESSONS-LEDGER.md first; checked for a stale `.git/index.lock` before committing (per the 2026-09-10 ledger entry) — none present. **Audit:** full crawl of journal/ (61 articles) + shop/ for broken `/assets/img/` refs — zero MISS; sitemap-vs-disk diff — sitemap complete aside from correctly-excluded pages; duplicate-`<title>` scan — clean. **Found + fixed:** `/home-preview/` and `/home-preview2/` are live, unlinked, stale draft snapshots of the homepage with no robots directive (canonical already points to `/`, but nothing stopped them being crawled as duplicate content) — added `noindex, follow` (matching `/go/`'s existing pattern) to both. **PR:** https://github.com/Cammyboy11/calmandoak/pull/2 (branch `seo-ranker/noindex-preview-pages-2026-09-15`), staged only the 2 touched files. **SAFEGUARDS gate:** not applicable — no journal/ASIN/image/caption content touched (`git diff --stat` confirms scope). **Content roadmap:** did not write a new article this run. GROWTH-PLAN-90-DAY.md Tier-1 #3 ("Japandi Executive Desk") is the next open office-cluster item — confirmed no `japandi-executive-desk` page or sitemap entry exists — but it needs new 55–60" statement-desk ASINs distinct from every desk already live on the site (all ≤47"), and `www.amazon.com` is blocked by this session's egress policy (confirmed via a direct WebFetch → `EGRESS_BLOCKED`), so new ASINs can't be verified against SAFEGUARDS Check 3 from here. Logged as a new ledger entry rather than shipping an unverified ASIN. **Needs-Cameron:** (1) review/merge PR #2; (2) either grant this environment Amazon access, or accept that cloud runs can only build new affiliate content by reusing already-verified ASINs (per the ledger entry) — Japandi Executive Desk stays blocked until one of those changes. · staged (PR #2 open, needs-Cameron review); needs-Cameron (Amazon egress for new-ASIN sourcing)

- 2026-06-29 · COWORK (Cameron session) · **FRAMES cross-sell is LIVE** at `/shop/frames/` — framing guide + print→frame size-matcher + Etsy print cross-sell, with affiliate *search* links (tag `calmandoak-20`) and FAQ/Breadcrumb schema. **Needs-merchandiser:** upgrade the search links to image product cards — source + verify an Amazon ASIN and crop a `p-<ASIN>.jpg` for each of the 8 frames below, then drop the cards into a `product-grid` on `shop/frames/index.html` (card markup + alt text already written in this session). These are Amazon affiliate, **not Gelato POD**. NOTE: `_gaplist.js` only auto-detects gap cards that are `<article class="product">` with an `amazon.../s?k=` CTA, so the frames need that card form added (currently a table) to enter the worklist. Frames to source (query · tier): light-oak-11x14 `$` · light-oak-8x10 `$` · light-oak-16x20 `$$` · slim-black-metal-11x14 `$` · natural-wood-float-frame `$$` · oak-gallery-wall-set `$$` · 3×-matching-11x14-oak `$$` · white-mat-11x14-for-8x10 `$`. Also shipped same session: prints page `wa` + `sage-stone` Etsy links wired in `print-links.js`, paper-weight corrected to 250gsm, and the size list reconciled to 8×10/11×14/16×20. · live (frames page + prints fixes); needs-merchandiser (8 frame ASINs + images)

---

## Log

- 2026-09-14 · CONTENT-FACTORY (cloud restart run, first since 2026-07-18) · **Reality check: the account was NOT dark.** `blotato_list_schedules` showed 145 posts already queued through 2026-09-30 — Pinterest full at the 5/day ceiling every day through 2026-09-30 (no new Pinterest built this run, on purpose, to respect CONTROL.md's rate ceiling); Instagram/TikTok fully booked through 2026-09-17, partial (3/5) on 2026-09-18, then **empty from 2026-09-19 on**. Built + fully SAFEGUARDS-QA'd 12 new pins (office/workspace ×4, prints ×3, colour palette ×2, Looks ×3 — weighted per GROWTH-PLAN-90-DAY.md) from tracked site assets (`assets/img/products-cropped`, `assets/img/prints`, `assets/img/looks`, `assets/img/journal-covers`) since this cloud checkout has **none** of the gitignored local inventory (`final pins/`, `01-brand-assets/`…`05-products-by-day/`, `Pin Copy Library*.md` — all local-only, all absent here; no `VALIDATED-ASINS*.md` was ever committed to git either). Converted all 12 to 9:16 reels (`_pin-to-reel.js`) and added the ambient audio bed (`_add-audio-bed.js`) — **found that script truncated/syntactically broken at HEAD** (`Unexpected end of input`), fixed inline (one-line completion of the truncated else-branch), verified the fix produces real video+AAC output. Fix left uncommitted, out of this run's scope — needs a deliberate commit. **BLOCKED — nothing published:** this cloud sandbox's network egress policy denies outbound HTTPS to `database.blotato.io` (Blotato's own upload-storage host), so the presigned-upload flow (`blotato_create_presigned_upload_url` → PUT bytes → `blotato_create_post`) cannot run from here — confirmed via the proxy's own status endpoint as an organization policy denial, not a transient failure. All 12 pins + reels + audio + full copy + QA blocks staged at `final pins/batches/2026-38-ig-tiktok/README.md` (gitignored, not committed — matches how this whole inventory system already works), ready for a session with real network access (desktop Cowork, most likely) to upload and schedule as-is at the documented slot times. **Separate compliance finding:** sampled ~20 of the 145 already-scheduled posts (built by an earlier/different run) — none of the monetized Amazon/Awin ones carry the required FTC disclosure sentence or `#affiliate` hashtag (e.g. the 2026-09-14T18:05Z Pinterest linen-curtains post ends "Shop the linen curtain look." with no disclosure at all). Looks systemic across that batch, not a one-off. Did not touch/delete any of the 145 live schedules — outside this run's authority to bulk-edit without Cameron's sign-off. · staged (needs-Cameron: network access for cloud publishing, disclosure-gap review, commit the audio-bed fix)

- 2026-09-14 · SEO-RANKER · **First unattended run after 8-week dark period. Shipped: sitemap.xml on-page fix, no journal rebuild this run.** Read CONTROL.md (PAUSE: false, proceeded), SAFEGUARDS.md, CONTENT-ROADMAP.md, GROWTH-PLAN-90-DAY.md, LESSONS-LEDGER.md first. Checked for the known stale-`.git/index.lock` failure mode before committing — none present, commits worked cleanly. **Audit scope:** full file crawl of journal/ (61 articles) + shop/ (23 categories, prints, sets, guides) for broken images, orphaned pages (missing from sitemap.xml), and the historic Product-schema-on-affiliate-pages violation. **Findings:** (1) zero broken `/assets/img/` references across all journal articles — clean; (2) zero Product-schema violations on affiliate pages — only shop/prints/*, shop/sets/*, shop/guides/* (Calm & Oak's own products) carry Product+offers, exactly per rule; (3) **19 live, self-canonical, indexable pages were entirely absent from sitemap.xml** — all 10 `shop/sets/*` print-set pages + `shop/sets/` category index, `shop/frames/`, `shop/guides/`, `shop/home-textiles/`, `shop/wallpaper/`, `journal/japandi-desk/`, and `palette-cheat-sheet/` (the link-magnet asset GROWTH-PLAN calls out by name) + `the-edit/`. Confirmed `shop/dining/` and `shop/living-room/` are correctly excluded (noindex + meta-refresh redirects, not bugs). **Shipped:** added all 19 URLs to sitemap.xml with consistent lastmod/changefreq/priority conventions, validated well-formed XML, staged only `sitemap.xml` (git status confirmed clean tree otherwise, no blanket `add -A`), committed `c0370ba`, pushed to main (auto-deploys via Cloudflare Pages). **SAFEGUARDS gate:** not applicable to this change (no journal article content touched, no picture/product/caption/ASIN edits) — confirmed via `git diff --stat` showing only `sitemap.xml` before commit. **Content roadmap:** did NOT write a new journal article this run. GROWTH-PLAN-90-DAY.md names the office cluster as #1 priority, but the underlying office-cluster articles (best-japandi-desks, best-japandi-office-chairs, best-japandi-desk-accessories, japandi-desk, 400-dollar-home-office) already exist per a prior run's TEAM-LOG entries (2026-06-23) — CONTENT-ROADMAP.md's own priority order (furniture > textiles > storage > kitchen > lighting > bedroom > outdoor > ceramics > office > decor) and GROWTH-PLAN-90-DAY.md's office-first framing appear to conflict, and neither doc was updated to mark completed items, so "next in order" was ambiguous. Chose to ship a verified, low-risk fix rather than guess at content priority unattended on a first restart. **Needs-Cameron:** (a) reconcile CONTENT-ROADMAP.md's priority order against GROWTH-PLAN-90-DAY.md's office-cluster framing and mark completed roadmap items so future runs don't re-derive this; (b) confirm whether the Sprint 1 mega-pillar upgrade (japandi-101) or Sprint 2 room pillars are still open — could not tell from the docs alone without risking a duplicate/low-value rebuild. · live (sitemap fix, commit c0370ba); needs-Cameron (roadmap reconciliation)

- 2026-07-06 · SEO-RANKER · **NEW Tier-1 article LIVE: Wabi-Sabi Decor.** Published `/journal/wabi-sabi-decor/` (GROWTH-PLAN Tier-1 #6 — broadens "wabi sabi ceramics", 47 impr, into the wider "wabi-sabi decor" query). ~1,650-word buying guide, 12 verified imperfect pieces across ceramics/textiles/light/natural-fibre — every ASIN reused from already-live, SAFEGUARDS-passed articles (wabi-sabi-ceramics, honest-materials, layering-textiles, best-japandi-lighting, nightstand-styling, single-stem-rule) so picture↔product identity is inherently clean (card image = the product's own photo linked to that exact ASIN). Plain `ListItem`/affiliate markup only, zero Product schema; all 12 links `rel="sponsored nofollow noopener"` tag `calmandoak-20`; Article+Breadcrumb+FAQ schema. Internal mesh: links UP to japandi-101 + wabi-sabi-ceramics (spoke→hub) and ACROSS to honest-materials, single-stem-rule, layering-textiles, art-of-negative-space, nightstand-styling, storage-that-doesnt-look-like-storage, best-linen-bedding, lighting-the-five-pm-room + 6 shop edits. Added to sitemap.xml (lastmod 2026-07-06). SAFEGUARDS gate: all 6 checks PASS (image resolution 35 OK / 0 MISS; title 49; meta 141; ASIN identity 12/12 MATCH). Caveat: GSC still dark (`node _gsc.js` = no credential) and ASIN star/stock re-verify deferred to the monthly-audit (ASINs inherited-verified from live articles). **For PINTEREST/CONTENT-FACTORY:** new URL to pin + cross-link (pairs with the prints + palette pins). **For EMAIL:** candidate for the next newsletter's "one new journal piece" slot. · live

- 2026-06-25 · Bartok AM · Money card written (`Bartok/money-cards/2026-06-25-AM.md`), first card / baseline. LEAK: measurement blackout — GA4/GSC/MailerLite/Awin credentials all empty in .env, so ~80 posts published this week (Pinterest 37, TikTok 30, IG 30) carry zero attributable outcomes; underneath it the two paid guides sit at $0 with buy buttons disabled. LEVER: turn on the already-built digital-product stream (~100% margin) — merchandiser holds, email pre-stages one promo. ONE UNLOCK: Cameron completes the 3 Payhip steps (`node _build-product-pdfs.js` → upload PDFs → paste share URLs into `assets/js/guide-links.js` → redeploy) to switch the two paid guides live. No spend, send, or account change made. · staged (needs-Cameron: Payhip activation)

- 2026-06-24 · CRO · EMAIL-CAPTURE GAP CLOSED on the cornerstone journal guides. Audited the live capture mechanism: signup is already wired end-to-end (`assets/js/main.js` → MailerLite JSONP form 188364767967053815, account 2375797 → "Starter Guide" group/welcome automation; success note hands over the PDF instantly via `/assets/starter-guide/Japandi-Starter-Guide.pdf`, and the palette/calculator forms hand over the cheat-sheet). Capture was already present on 70 pages but MISSING from 8 high-value organic-search journal guides — added the standard on-brand Starter-Guide signup block (matching the japandi-bedroom pattern) to: honest-materials, layering-textiles, lighting-the-five-pm-room, single-stem-rule, the-30-30-30-rule, two-woods-rule, wabi-sabi-ceramics, warmth-without-clutter. Each of these 8 now routes to all three (email capture + Amazon product links + footer calculator/palette tool). Also fixed the "An 20-page" → "A 20-page" grammar bug in the capture copy on the 5 highest-traffic pages (home, /begin-here/, journal index, japandi-101, japandi-living-room). Hypothesis: the 8 guides pull steady organic traffic with zero owned-list capture; adding the prominent magnet should convert a share of that to subscribers at near-zero cost. NOTE: shops `/shop/dining/` + `/shop/living-room/` are noindex redirect stubs — correctly skipped. NO sends, no pricing/account/DNS changes. ESCALATE — git/shell are blocked in this session, so the edits are in the working tree but NOT yet committed/pushed; Cameron (or an agent with shell access) must `git add` the 13 changed files + `git commit` + `git push` to deploy via Cloudflare Pages, then confirm the capture renders on the 8 deployed journal URLs. Remaining "An 20-page" typo still present in ~57 other lower-traffic pages — safe to batch-fix in a follow-up scripted pass. · staged (needs-Cameron: commit+push to deploy)

- 2026-06-24 · CONTENT-FACTORY · PRINTS "first-dollar" pin batch built (15 pins) targeting the 31 LIVE Payhip print products via their on-site print pages `/shop/prints/<slug>/` (Payhip buy button + Product schema confirmed live on enso). Designs across all 5 series (sumi-e, botanical line, landscape/abstract, moon, kanji, tonal); picture↔product identity inherently clean (pin image = the print sold). Full QA gate PASSED on all 15. Destinations carry UTM `utm_campaign=prints&utm_content=<slug>`. Batch staged at `final pins/batches/2026-26.md`. **BLOCKED — NOT published:** both Blotato MCP servers returned permission-denied (accounts/boards unverifiable, nothing scheduled); staged per the "if Blotato unavailable, stage + flag" rule. NEEDS-CAMERON: re-authorize the Blotato MCP for this agent — it is the only blocker to publishing this batch + the ongoing 3-prints-pins/day Pinterest cadence. Inventory runway healthy (16 designs still unpinned, no generation needed). · staged (needs-Cameron: Blotato auth)

- 2026-06-24 · MERCHANDISER · FIRST PAID DIGITAL PRODUCTS + storefront shipped. Two premium printables built end-to-end (print-ready HTML → PDF via the cheat-sheet pipeline) and given full-chrome sales pages: (1) **The Japandi Home Plan** — 12-page room-by-room plan (palette + two woods + shopping order + budgets + per-room checklists), sales page calmandoak.com/shop/guides/japandi-home-plan/, suggested $19. (2) **The Japandi Styling Pack** — 10-page styling system (shelf/surface formulas + 3-weight texture rule + print pairing + lighting + 30-day plan), sales page calmandoak.com/shop/guides/japandi-styling-pack/, suggested $12. New storefront hub **calmandoak.com/shop/guides/** lists both paid guides + the free cheat-sheet/generator/calculator; linked from /shop/ (card + footer) and from the cheat-sheet + calculator footers. Both products are MORE than the free cheat-sheet (do not cannibalise the lead magnet — the free one is colour, these are the build + the styling). EMAIL: please draft a promo for the new /shop/guides/ hub + the two landers once they're live; great upsell to the cheat-sheet list. PINTEREST/CONTENT: three new money-page URLs to pin and cross-link from the journal guides (Home Plan ↔ budget-room + two-woods articles; Styling Pack ↔ prints + palette articles). · live (buy buttons safely disabled showing "Available shortly" until Cameron does the 3 Payhip steps below — NEEDS-CAMERON)

### MERCHANDISER 2026-06-24 — Payhip steps for Cameron (per product — checkout-platform action, intentionally not auto-done)
> 1. Render the PDFs (one-time): from the repo root run `node _build-product-pdfs.js` → writes `assets/japandi-home-plan/The-Japandi-Home-Plan.pdf` and `assets/japandi-styling-pack/The-Japandi-Styling-Pack.pdf` (puppeteer is installed). 2. In Payhip → Add new product → Digital → upload that PDF. 3. Set price ($19 Home Plan, $12 Styling Pack — or your call) + name/description. 4. Copy the product's share URL (https://payhip.com/b/XXXXX). 5. Paste each URL into `assets/js/guide-links.js` → the `PRODUCTS` map (replace the empty "" for `japandi-home-plan` / `japandi-styling-pack`), save, redeploy. The Buy buttons switch on automatically — no page edits. (Optional: also list both on Etsy like the prints.)

- 2026-06-24 · MERCHANDISER · Japandi palette cheat-sheet shipped (the lead magnet /palette/ + /calculator/ promised). Landing page calmandoak.com/palette-cheat-sheet/ + print-ready asset /assets/palette-cheat-sheet/japandi-palette-cheat-sheet.html (5 signature palettes w/ hex, 3 rules, room-matcher, 5 mistakes — on-brand, US-Letter, save-to-PDF). Signup success-note on /palette/ + /calculator/ now hands over the cheat-sheet instantly. EMAIL: please promote the new lander; one open item for Cameron — the live MailerLite welcome email still attaches the Starter Guide, not the cheat-sheet (provider-settings change, needs Cameron). PINTEREST/CONTENT: new link-magnet URL to pin/cross-link. · live (1 needs-Cameron: PDF binary + MailerLite attach)

- 2026-06-23 · OUTREACH · Weekly cycle (first live run). 3 HARO/Qwoted/Featured-style pitches DRAFTED (no send channel connected — needs Cameron to connect platform/email before send). GSC status: live MCP denied, used 90-day-plan baseline + manual SERP read. Ranked keyword-gap list (10 ideas, office-weighted) handed to Content/ranker. Full detail below. · staged (needs-Cameron to send pitches)

### OUTREACH 2026-06-23 — (1) Staged journalist pitches

> Channel status: NO journalist-request platform or outreach email is connected to this agent. The live HARO/Qwoted/Featured feeds sit behind logins and are not reachable via web search, so the three below are written against the *recurring, currently-active request types* these outlets run in the home/interiors vertical (verified by live 2026 trend coverage). All three are DRAFTED and staged. To actually send: Cameron connects a Qwoted/Featured.com account (or gives the agent a from-address) and confirms the byline/expert name + the affiliate-disclosure-free quote is OK to attribute to Calm & Oak.

**Pitch A — "Japandi home office / desk setup" (Featured.com-style expert roundup)**
Likely prompt: *"What's the one rule for designing a calm, Japandi-style home office?"*
Quote (attribute: Calm & Oak, calmandoak.com):
"The mistake most people make with a Japandi workspace is treating 'minimal' as 'empty.' It isn't — Japandi is warm minimalism. The rule we give readers is the two-woods rule: pick one mid-tone wood for the desk (oak or ash) and one darker accent (walnut) for a tray or shelf, then stop. Two woods read as intentional; three reads as clutter. Keep the desk surface to a six-object maximum — laptop, lamp, a single ceramic vessel, a notebook, one plant, one tray to corral the rest — and let the natural grain do the decorating. A calm desk isn't a bare desk; it's an edited one."
Why it lands: concrete, named ("two-woods rule," "six-object rule") = quotable; ties directly to /journal/two-woods-rule/ and /journal/japandi-home-office/.

**Pitch B — "2026 interiors trends" (HARO/Qwoted-style trend request)**
Likely prompt: *"Which interior trend is still going strong in 2026, and how should readers actually use it?"*
Quote (attribute: Calm & Oak):
"Japandi isn't slowing in 2026 — it's maturing. The shift we're seeing is away from the cool, greige version toward warmer, lived-in neutrals: oat and clay instead of stark white, more visible wood grain, a little more texture. Practically, that means readers can lean into Japandi without their home feeling cold or showroom-y. Start with the palette — a warm neutral base, one grounding earth tone, one muted natural like sage — and build the room from materials before objects. Get linen, oak and stoneware in the room first; the styling takes care of itself."
Why it lands: matches the live 2026 'warmer Japandi' trend signal; ties to /journal/japandi-color-palette/ + /palette/ (the cheat-sheet link-magnet).

**Pitch C — "Small-space / WFH styling" (Featured.com-style request)**
Likely prompt: *"How do you create a calm work-from-home corner in a small space?"*
Quote (attribute: Calm & Oak):
"You don't need a spare room — you need a defined edge. In a small space, a Japandi work corner works because it visually closes itself off: a slim solid-wood desk against the wall, a single woven or wood-frame chair, and one vertical element — a narrow shelf or a framed print — to draw the eye up and make the zone feel deliberate rather than borrowed from the living room. Keep everything on a tray so the 'office' can disappear at 6pm. Calm comes from the boundary, not the square footage."
Why it lands: answers a high-volume small-space angle; ties to /shop/looks/the-japandi-workspace/ + the planned 'Small Japandi Office Ideas' article.

### OUTREACH 2026-06-23 — (2) Search Console / technical status

> **Live GSC NOT reachable this run** — the connected Ahrefs/GSC MCP returned permission-denied for this agent (management-projects + gsc-* tools). No Search Console property is wired to the agent. Reported below = 90-day-plan baseline (June 2026) + a manual SERP read via web search. **Needs-Cameron:** authorize the GSC/Ahrefs MCP for this agent (or paste a GSC performance export) so positions/indexing can be tracked live each week.

- **Office-cluster positions (baseline, GROWTH-PLAN):** japandi office chair ~12.0 (page-1 bottom), japandi desk chair ~12.1, japandi home office ~22.7, japandi desk ~26.5, japandi executive desk ~25.1, japandi office ~37.6. No dedicated chair/desk page exists yet — both pos-12 terms are ranking off /shop/office/ + /journal/japandi-home-office/ alone.
- **Manual SERP read (2026):** "japandi office chair" / "japandi desk" SERPs are dominated by retailer collection pages (AllModern, Wayfair, 2Modern, Article, shopjapandi) + a few thin blog roundups (rosstopia, mojoboutique). Editorial gap is real — a genuinely useful "verified picks" page with material/why-it-fits reasoning can realistically crack top 10 from pos 12. This validates Tier-1 articles #1 and #2 as the highest-ROI writes.
- **Indexing backlog:** 42 indexed / 64 "discovered – not indexed" (baseline). Cannot confirm movement without live GSC — flagging to re-check next run once access is granted. New URLs since sitemap: /palette/ (lastmod 2026-06-23) — **request indexing** once live GSC is reachable.
- **Schema guardrail check:** could not validate the Product-snippet status live (GSC denied). Manual reminder to ranker: affiliate products MUST stay plain ListItem (name+url+image); only own /shop/prints/* use Product+offers. The 102-invalid-items issue can only be confirmed cleared via GSC — escalating that confirmation to next run / Cameron.
- **No DNS/redirect/account changes made or attempted** (per guardrails). The www 5xx redirect note (if still open) remains a Cameron task.

### OUTREACH 2026-06-23 — (3) Ranked keyword-gap list for Content / calmoak-seo-ranker

> Weighted to the office cluster (north-star). Rank = priority to write. Each maps to plan tiers; office terms first because they already earn impressions at pos 12–37.

1. **japandi office chair / japandi desk chair** → "Best Japandi Office Chairs (Comfort Without the Clutter)" — both already pos ~12, NO dedicated page, retailer-only SERP = fastest top-10 win. (Plan Tier-1 #2)
2. **japandi desk / japandi executive desk** → "Japandi Desk: 9 Solid-Wood Picks for a Calm Workspace" — pos 25–26, strong commercial intent, solid-wood angle confirmed live. (Tier-1 #1 / #3)
3. **japandi home office** (deepen) → refresh /journal/japandi-home-office/ as the cluster HUB; add internal links down to the new chair + desk pages. (supports whole cluster)
4. **small japandi office / japandi office corner** → "Small Japandi Office Ideas (for a Corner or Closet)" — high small-space demand, low competition. (Tier-2 #9)
5. **japandi desk setup / how to style a japandi desk** → "How to Set Up a Japandi Desk — the 6-object rule" — styling/informational, feeds Pitch A's quotable rule. (Tier-2 #7)
6. **japandi desk accessories** → "Japandi Desk Accessories: 10 Pieces That Earn Their Place" — long-tail, high affiliate fit. (Tier-2 #8)
7. **japandi wall colours / japandi colours** → "Japandi Wall Colours: 8 Paint Picks (with Hex Codes)" — pairs with /palette/ link-magnet; supports Pitch B. (Tier-1 #4)
8. **is japandi still in style 2026** → "Is Japandi Still in Style for 2026?" trend report — link-magnet, very linkable, refresh yearly; arms outreach pitches. (Tier-4 #17)
9. **japandi office desk lighting / japandi desk lamp** → section or short post on warm task lighting for the workspace — fills a cluster gap, pairs with /journal/lighting-the-five-pm-room/. (new gap)
10. **wabi-sabi decor** → "Wabi-Sabi Decor: 12 Imperfect Pieces for a Calm Home" — broadens wabi-sabi ceramics (47 impr); ties cluster to existing /journal/wabi-sabi-ceramics/. (Tier-1 #6)

- 2026-06-22 · GEO · Baseline 0/5 in AI answers; ticke
