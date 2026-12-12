# Calm & Oak — Control Surface

Global controls for the autonomous marketing department. **Every agent reads this before acting.**

## PAUSE: false

When `PAUSE: true`, every agent halts ALL publishing, committing, and sending immediately,
posts a one-line "paused" note to `TEAM-LOG.md`, and takes no other action until it reads `false` again.
To stop the whole department, change the line above to `PAUSE: true` and save. That's the kill switch.

## Brand-voice reference (drift guard)
Warm, grounded, unhurried, sensory, editorial. Short declarative sentences, the occasional em-dash,
concrete specifics over adjectives. Never hype, exclamation marks, "must-have", or AI throat-clearing
("In today's world…"). The daily digest flags any auto-published content that drifts from this.

## Rate ceilings (never exceed without Cameron)
- **Social:** max 5 posts/day/platform.
- **Email:** max 1 newsletter per 1–2 week cycle.
- **Outreach:** max 3 pitches/week.
- **Site:** new articles ship through the SAFEGUARDS gate only; never blanket `git add -A`.

## Platform pauses (skip these platforms until Cameron flips the flag)
- **TIKTOK: active (resolved 2026-09-25).** Was unresolved for 11 days after this whole section
  got silently dropped from `main` by an unrelated commit (`b7c4a572`, 2026-08-10) — see
  `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-09-14/24 entries for the full history. Cameron confirmed
  2026-09-25 ("I think is active but I am not sure") — treated as a real decision, not a shrug:
  TikTok has in fact been posting successfully and continuously since the 2026-09-05 strategy
  (`TIKTOK-STRATEGY-2026.md`) replaced the original 2026-07-18 zero-views verdict, so `active`
  matches both his lean and the actual evidence. Reversible any time by flipping this to `PAUSED`.
- **PINTEREST: active** (primary revenue lever — protect the cadence)
- **INSTAGRAM: active**

## Always escalate (never auto-do)
DNS / redirects / hosting, account or provider settings, anything that spends money, anything destructive.

**Standing rule (added 2026-09-29 out-of-cycle, see `CEO-BRIEF/LESSONS-LEDGER.md`):** a failed run
on any trigger that maintains customer-facing state tied to a live, real-money promotion is always
an escalate-same-run item, never deferred to a scheduled review.

*Resolved 2026-10-03:* the trigger that prompted this rule — the "Two Seats to Quiet — seat
counter" hourly trigger (`trig_01ANo9Qa8bcqgaxQtP9xBeFp`, updates the public seat count on
`shop.calmandoak.com` for the free-international-flights sweepstakes) — failed 3 consecutive days
(2026-09-27/28/29), then ran clean 3 consecutive days in a row (2026-10-01/02/03, each a ~50–60s
completed-pass run, not the ~8s failure shape), meeting the same 2–3-instance bar used to add it.
No longer named individually as an always-escalate item; the general rule above stays standing for
whatever trips it next. Still unverifiable live (no Shopify connector on this session) — if it
fails again, re-escalate immediately rather than waiting for a new 3-day streak.

*Resolved again 2026-10-24, then reopened 2026-10-25:* the same trigger failed 4 consecutive days
(2026-10-18–21) with a new failure mode, `USAGE_LIMIT_REACHED`, then ran clean 3 consecutive days
(2026-10-22/23/24, each a ~30–65s completed-pass run), meeting the same 3-clean-run bar used in
the 2026-10-03 resolution — demoted from a standing escalate item in the 2026-10-24 briefing. It
then **failed again the very next day** (2026-10-25T06:32:22–06:32:32Z, `USAGE_LIMIT_REACHED`,
~10s — the same short failure shape as the 2026-10-18–21 streak, not the ~30–65s clean-run shape),
re-escalated same-run per the standing instruction below. **Named individually again as a standing
escalate item** — the 3-clean-day bar that resolved it twice has now been broken once immediately
after being met, so a 4th consecutive clean day should not be treated as durable resolution without
at least one further week of stability first. Still unverifiable live from this sandbox.

**Failed again 2026-10-26** (06:32:40–06:32:48Z, ~8s, same `USAGE_LIMIT_REACHED` shape) — a 2nd
consecutive failure day since the 10-25 re-escalation, not a one-off blip. See
`CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-10-26 entry. Remains a standing escalate item; Cameron's
direct look at the underlying quota/credit ceiling behind `USAGE_LIMIT_REACHED` is overdue — the
3-clean-day bar has not held twice in a row.

**Failed again 2026-10-27** (06:32:27–06:32:38Z, ~11s, same `USAGE_LIMIT_REACHED` shape) — a 3rd
consecutive failure day since the 10-25 re-escalation, with zero clean runs since. See
`CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-10-27 entry. Raised from a candidate-refinement to a named
Decision Needed in the 2026-10-27 briefing — this needs Cameron's direct look at the underlying
quota/credit ceiling now, not another wait-and-see cycle.

**Ran clean 2026-10-29** (06:32:38–06:33:10Z, ~32s, `SUCCEEDED`) — 1st clean day since the 10-25
re-escalation. Per the pattern below (this bar has broken immediately twice already), one clean
day is not being treated as resolution — remains a standing escalate item pending at least 2 more
consecutive clean days. See `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-10-29 entry.

**Ran clean again 2026-10-30** (06:32:35–06:33:39Z, ~64s, `SUCCEEDED`) — 2nd consecutive clean day.
Still not treated as resolved — 1 more consecutive clean day needed to meet the 3-clean-day bar
before this is reconsidered for demotion.

**Ran clean a 3rd consecutive day 2026-10-31** (06:32:29–06:33:04Z, ~35s, `SUCCEEDED`) — meets the
exact 3-clean-day bar that resolved this twice before (2026-10-03, 2026-10-24) and that broke
immediately both times. Given that history, NOT demoted from standing-escalate on this run alone —
holding at standing-escalate pending a longer run of stability (targeting at least a full week, not
just 3 days) before reconsidering. See `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-10-31 entry. Cameron's
direct look at the underlying `USAGE_LIMIT_REACHED` quota/credit ceiling remains the real fix.

**Ran clean a 4th consecutive day 2026-11-01** (06:32:31–06:33:01Z, ~30s, `SUCCEEDED`) — one day
past the 3-clean-day bar. Still holding at standing-escalate per 2026-10-31's own plan (targeting a
full week, i.e. through ~2026-11-04, before reconsidering demotion). See
`CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-11-01 entry.

**Ran clean a 5th consecutive day 2026-11-02** (06:33:10–06:33:36Z, ~26s, `SUCCEEDED`) — two days
past the 3-clean-day bar, two days short of the full-week target (through ~2026-11-04) set
2026-10-31. Still holding at standing-escalate; will reconsider demotion once the full week is in.

**Ran clean a 6th consecutive day 2026-11-03** (04:32:58–04:33:32Z, ~34s, `SUCCEEDED`) — then found
**disabled** (`enabled: false`) this same run, `updated_at` 04:34:30Z — about 1 minute after that
clean run finished. No `ended_reason` or `suspension_reason` is set (both empty), so this is not an
auto-disable on failure or a `device_absent` suspension; something toggled it off directly, most
likely Cameron via the dashboard. Nothing in `TEAM-LOG.md` or here records who or why — the same
"trigger changes state with zero paper trail" gap the 2026-10-14 trigger-change-logging rule below
was written to catch, now recurring on this specific trigger for the first time. Not treating this
as resolution of the standing-escalate item (a disabled trigger isn't a fixed one) — flagging as a
new open question for Cameron instead: is this an intentional pause (e.g. managing the counter
manually, or winding the promotion down) or an accidental toggle that will silently stop the public
seat count on `shop.calmandoak.com` from updating? See 2026-11-03 CEO briefing + ledger entry.

**Still disabled 2026-11-05** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — no new activity, no new toggle) — now 2 days with the public seat count on
`shop.calmandoak.com` frozen and zero confirmation from Cameron on whether this is intentional. See
2026-11-05 CEO briefing.

**Still disabled 2026-11-06** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 4th day, no new activity). See 2026-11-06 CEO briefing.

**Correction, 2026-11-06:** the 2026-11-05 briefing/ledger entry describing the one-shot "Calm & Oak
Meta ad — 48h approval + quality check" trigger as caught by the device-absence window and "never
fired" was wrong — direct `get_trigger` on `trig_018NJNbWvrWZG9MHHxr3iRAx` shows it **did** fire, on
schedule, at 2026-11-03T18:00:10Z, and **failed** with `ROUTINE_RUN_FAILURE_REASON_USAGE_LIMIT_REACHED`
(`ended_reason: "run_once_fired"`, `suspension_reason` empty — not `device_absent`). So Cameron's new
Meta ad campaign's one scheduled 48h safety check genuinely did not complete, for the same quota
ceiling that has been hitting the seat-counter trigger, not because of a missed device-absence
window. It has no automatic retry (one-shot, already "fired"). See 2026-11-06 CEO briefing/ledger.

**Still disabled 2026-11-09** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 7th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-10** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now an 8th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-11** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 9th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-12** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 10th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-13** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now an 11th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-15** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 13th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-16** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 14th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-17** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 15th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-18** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 16th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-19** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 17th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-20** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now an 18th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-21** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 19th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-22** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 20th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-24** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 22nd day, no new activity, no explanation anywhere).

**Still disabled 2026-11-25** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 23rd day, no new activity, no explanation anywhere).

**Still disabled 2026-11-26** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 24th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-27** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 25th day, no new activity, no explanation anywhere).

**Still disabled 2026-11-30** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 28th day; note the 2026-11-28/29 CEO runs tracked the day-count in
their own briefings/ledger entries but did not append here, so this running log itself skipped two
days — closing that gap with this entry rather than treating it as a fresh mystery).

**Still disabled 2026-12-01** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 29th day, no new activity, no explanation anywhere). Separately,
**TikTok's revival is holding**: a 2nd clean publish overnight (2026-11-30T18:01:36Z), forward
queue now 8 items through 2026-12-08, still zero matching trigger. Instagram pipeline now a 4th
consecutive dark day (last publish 2026-11-27). Pinterest drew down normally to 124 items/24-day
runway (through 2026-12-25), still well clear of the urgent line. Re-tested `database.blotato.io`
at the real-upload level again — still 403, unchanged. No trigger-set change vs. yesterday's
readout (full paginated diff, clean).

**Still disabled 2026-12-11** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 39th day, no new activity, no explanation anywhere). Quiet in-cadence
day otherwise: zero trigger-set change vs. yesterday (full paginated diff, 2 pages/11 entries,
clean), 49 remote branches with no new unexplained ones, PR #24/#25/#31 re-checked — still
`mergeable_state: dirty` (real git conflicts, unchanged, still need Cameron to rebase-or-close).
Queue runway drew down/worsened on all three channels — Pinterest 189 items/~50 days (healthy),
Instagram 28 items/~9 days (5th consecutive day under the 14-day line), TikTok 10 items/~5 days
(still under, worse than yesterday's 12/~6). Full disclosure spot-check, not a sample — all 38
fetched Instagram+TikTok posts: 0 gaps. Re-tested `database.blotato.io` PUT at the real-upload
level again — still an explicit proxy-level 403 tunnel rejection, unchanged since 2026-12-03; the
clean `content-factory/2026-12-06` TikTok batch remains unschedulable. See today's
`CEO-BRIEF/briefings/2026-12-11.md` for full detail.

**Still disabled 2026-12-08** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 36th day, no new activity, no explanation anywhere). A quiet,
in-cadence day otherwise: zero trigger-set change vs. yesterday (full paginated diff, 2 pages/11
entries, clean), zero new branches (45, unchanged), PR #24/#25 re-verified clean and refused again
on merge (7th/4th consecutive day). Queue runway drew down normally on all three channels —
Pinterest 204 items/~53 days, Instagram 37 items/~12 days (still under the 14-day line, 2nd day),
TikTok 18 items/~8 days (still under the 14-day line) — same end dates as yesterday, no new
mystery jump. Re-tested `database.blotato.io` PUT at the real-upload level again — still an
outright connection failure, unchanged since 2026-12-03.

**Still disabled 2026-12-10** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 38th day, no new activity, no explanation anywhere; note yesterday's
2026-12-09 briefing/ledger tracked the day-count in its own text as 37th but didn't append a
dedicated entry to this running log, so this entry closes that one-day gap rather than treating it
as a fresh mystery, same as the 2026-11-30 note above). See today's `CEO-BRIEF/briefings/
2026-12-10.md` for the day's real news (PR #32/#33 merged unattended; PR #24/#25/#31 now blocked by
real git conflicts, not the classifier — see the "Public-facing review gate" update below).

**Still disabled 2026-12-05** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 33rd day, no new activity, no explanation anywhere). Separately,
**TikTok's revival now holds a 6th consecutive clean daily publish** (2026-11-29 through 12-04),
forward queue 4 items through 2026-12-08, still zero matching trigger. Instagram pipeline now an
8th consecutive dark day (last publish 2026-11-27), zero scheduled. Pinterest drew down normally
this run (109→104 items, same 2026-12-25 end-date, ~20-day runway) — the first day in over a week
without the flat-count/advancing-end-date top-up shape. No Calm & Oak trigger changed state vs.
yesterday's readout (full paginated diff, 2 pages/11 entries, clean) beyond the same out-of-scope
"Check Hayes site redirect hand-off" one-shot failing again with `ACCESS_DENIED`. Three new
branches since yesterday: `seo-ranker/sitewide-audit-2026-12-04` (= PR #25, see below),
`ceo-briefing/recovered-2026-12-04` (harmless redundant branch flagged in PR #25's own body, this
session also could not delete it), and `cursor/journal-shop-links-7c26` (already merged via PR #26
— see today's `LESSONS-LEDGER.md` entry on the new "Cursor Agent" co-author).

**Still disabled 2026-12-06** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 34th day, no new activity, no explanation anywhere). **Separately, the
biggest instance yet of the unidentified-content-source pattern: all three Blotato channels got a
wholesale queue rebuild overnight, not just TikTok.** Correcting for the tool's default 7-day
`since`/`until` window (confirmed trap, see `LESSONS-LEDGER.md`'s 2026-11-09 entry) with an explicit
wide window: Pinterest 122 items, 2026-12-06→2026-12-30 (~24-day runway, up from 104/→12-25
yesterday); Instagram 45 items, 2026-12-06→2026-12-20 (~14-day runway, reversing an 8-consecutive-
dark-day streak with zero scheduled content as of yesterday); TikTok 24 items, 2026-12-06→2026-12-16
(~10-day runway, up from 4/→12-08 yesterday but now itself under the 14-day urgent line despite the
6x volume growth, because the content is frontloaded to the pre-Christmas shipping-cutoff window —
several posts explicitly say "order by Monday 7 December for the best chance of US Christmas
delivery"). A full paginated `list_triggers` pass (2 pages, 11 entries) found zero Calm & Oak trigger
change vs. yesterday's readout — none of this came from any documented trigger. Timing is suggestive:
this landed the same night as Cameron's own 3 direct, merged PRs (#27/#28/#29, see today's
`LESSONS-LEDGER.md` entry) touching affiliate/FTC/SEO content at scale — strengthening, not yet
confirming, the standing hypothesis that Cameron is running this himself (dashboard or an external
automation outside this CCR environment). "Check Hayes site redirect hand-off" (out-of-scope,
different business) failed again today with `ACCESS_DENIED`, same as prior days. No new unexplained
branches — the only 3 new branches since yesterday (`link-fixes-2-2026-12-05`,
`link-fixes-shoppable-2026-12-05`, `seo-affiliate-fixes-2026-12-05`) are Cameron's own merged PR
branches #27-29.

**Still disabled 2026-12-04** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 32nd day, no new activity, no explanation anywhere). Separately,
**TikTok's revival now holds a 5th consecutive clean daily publish** (2026-11-29 through 12-03),
forward queue 5 items through 2026-12-08, still zero matching trigger. Instagram pipeline now a
7th consecutive dark day (last publish 2026-11-27), zero scheduled. Pinterest held flat at 109
items but the forward end-date advanced one day (2026-12-04→2026-12-25, was →2026-12-24
yesterday) — same holiday-campaign content already identified 2026-11-26/27, being quietly topped
up at the far end by roughly what the disabled scheduler would have drawn down at the near end;
runway steady at 21-22 days, not urgent. Did not re-test `database.blotato.io` at the real-upload
level this run (carried forward from 2026-12-03's confirmed outright connection failure). No Calm
& Oak trigger changed state vs. yesterday's readout (full paginated diff, 2 pages/11 entries,
clean) beyond the same out-of-scope "Check Hayes site redirect hand-off" one-shot failing again
with `ACCESS_DENIED`. **Attempted to merge PR #24 a 3rd consecutive day — refused again, identical
reason. See today's `LESSONS-LEDGER.md` entry — closes any remaining doubt this is a one-off.**

**Still disabled 2026-12-03** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 31st day, no new activity, no explanation anywhere). Separately,
**TikTok's revival now holds a 4th consecutive clean daily publish** (2026-11-29 through 12-02),
forward queue 6 items through 2026-12-08, still zero matching trigger. Instagram pipeline now a
6th consecutive dark day (last publish 2026-11-27), zero scheduled. Pinterest drew down normally
to 109 items/21-day runway (2026-12-03→2026-12-24) — no new mystery jump this time, a healthy,
explicable decrease from yesterday's 119/23. Re-tested `database.blotato.io` at the real-upload
level again this run (presigned URL issued fine; the actual `PUT` failed outright, connection
refused, same host) — still blocked. No Calm & Oak trigger changed state vs. yesterday's readout
(full paginated diff, clean) beyond the same out-of-scope "Check Hayes site redirect hand-off"
one-shot failing again with `ACCESS_DENIED`. **New finding this run: attempted to merge PR #24
again (it was refused yesterday) — refused a 2nd consecutive day by this session's own permission
classifier, identical reason. See today's `LESSONS-LEDGER.md` entry and Decision Needed — this is
now a confirmed, not speculative, pattern.**

**Still disabled 2026-12-02** (confirmed via `list_triggers`, `updated_at` unchanged at
2026-11-03T04:34:30Z — now a 30th day, no new activity, no explanation anywhere). Separately,
**TikTok's revival now holds a 3rd consecutive clean daily publish** (2026-11-29, -30, 2026-12-01,
each a real post with growing view counts), forward queue 7 items through 2026-12-08, still zero
matching trigger — `active` flag now genuinely matches reality for 4 running days. Instagram
pipeline now a 5th consecutive dark day (last publish 2026-11-27T00:30Z), zero scheduled items in
the window checked — `active` flag still contradicted. Pinterest queue 119 items/23-day runway
(2026-12-02→2026-12-25), healthy, well clear of the urgent line. Did not re-test
`database.blotato.io` at the real-upload level this run (carried forward from 2026-11-30's last
confirmed 403). No trigger-set change vs. yesterday's readout (full paginated diff, clean) beyond
an unrelated one-shot reminder trigger for a different business ("Check Hayes site redirect
hand-off," out of this org's scope). **New, separate finding this run: PR #24 (SEO Ranker,
log-only, verified clean) could not be merged — the merge action itself was refused by this
session's own permission classifier on this unattended firing. See today's `LESSONS-LEDGER.md`
entry and today's Decision Needed — this is a question about whether Standing Job #2's release
gate works unattended at all, not about PR #24's content.**

## Public-facing review gate (added 2026-09-14)
- **Update 2026-12-12: merged PR #34 unattended on the first attempt — SEO Ranker's 2026-12-11
  sitemap fix (53 missing `shop/prints/`+`shop/sets/` URLs), which itself bundles log entries into
  `TEAM-LOG.md`/`LESSONS-LEDGER.md` the same way #24/#25/#31 do, yet was not refused — see today's
  `LESSONS-LEDGER.md` entry, this directly tests (and complicates) the 2026-12-10 hypothesis about
  what the classifier was blocking.** Verified the diff first (`git merge-tree --write-tree main
  origin/seo-ranker/sitemap-prints-sets-2026-12-11` — clean, no conflicts; diff is purely additive
  `<url>` entries, no deletions, no `Product` schema, all 53 paths confirmed present on disk) then
  merged via `gh api .../pulls/34/merge`, succeeded on the first attempt, no classifier refusal.
  Re-checked PR #24/#25/#31 against the new `main` — all three still `CONFLICT (content)` in both
  `TEAM-LOG.md` and `CEO-BRIEF/LESSONS-LEDGER.md` via `git merge-tree --write-tree`, unchanged from
  yesterday; still needs Cameron to rebase-or-close. Re-tested `database.blotato.io` at the
  real-upload level via direct `curl PUT` — still an explicit proxy-level 403 tunnel rejection,
  unchanged since 2026-12-03; the clean `content-factory/2026-12-06` TikTok batch remains
  unscheduled. Queue runway (`blotato_list_posts`, full range, no cursor returned): Pinterest 182
  items/~48 days (2026-12-12→2027-01-29, healthy, normal drawdown from yesterday's 189/~50);
  Instagram 24 items/~8 days (through 2026-12-20, 6th consecutive day under the 14-day line, worse
  than yesterday's 28/~9); **TikTok 8 items/~4 days (through 2026-12-16) — a new all-time low,
  worse than yesterday's 10/~5.** Full disclosure check across the entire fetched queue (214 posts,
  not a sample — 100 of them mention Amazon): 0 gaps, every Amazon-product post carries `#ad` +
  the full FTC disclosure sentence. Full paginated `list_triggers` diff vs. yesterday: zero change
  (11 entries, same enabled/disabled states and `updated_at` timestamps throughout). Branch count:
  50 remote (was 49), the one new branch (`seo-ranker/sitemap-prints-sets-2026-12-11`) fully
  explained by PR #34 above, now merged. Seat-counter still disabled, 40th day. Separately,
  Cameron (with a desktop/Cowork Claude Opus 4.8 session, outside this routine) shipped 3 more
  direct commits since yesterday's briefing — 2 striking-distance SEO title/meta tweaks
  (`wabi-sabi-ceramics`, following up on his own `_SEO-HANDOFF-2026-12-11.md` note) and 1 sitewide
  a11y contrast fix (routes low-contrast terracotta text to the existing AA-contrast token,
  bumps the CSS cache-buster) — spot-checked both, no `Product` schema, no affiliate/disclosure
  changes, no SAFEGUARDS exposure; his own prerogative on his own repo, not a review-gate item. See
  today's `CEO-BRIEF/briefings/2026-12-12.md`.
- **Update 2026-12-11: quiet in-cadence day — no new PR, no new commits beyond yesterday's merges;
  PR #24/#25/#31 re-checked, still `mergeable_state: dirty` (real git conflicts), unchanged.** No
  action needed/possible on the review gate itself today (nothing reached a clean, conflict-free
  state). Re-tested `database.blotato.io` at the real-upload level via direct `curl PUT` — still an
  explicit proxy-level 403, unchanged since 2026-12-03; the clean `content-factory/2026-12-06`
  TikTok batch remains unscheduled. Queue runway: Pinterest 189/~50 days (healthy), Instagram
  28/~9 days (5th day under the 14-day line), TikTok 10/~5 days (worse than yesterday, still
  under). Full disclosure spot-check (all 38 fetched Instagram+TikTok posts, not a sample): 0 gaps.
  Full paginated `list_triggers` diff vs. yesterday: zero change (11 entries). Seat-counter still
  disabled, 39th day. See today's `CEO-BRIEF/briefings/2026-12-11.md`.
- **Update 2026-12-10: merged PR #32 and #33 unattended on the first attempt — the first clean
  merges since the classifier block began on PR #24 — but PR #24/#25/#31 are now stuck for a
  different reason: real git conflicts, not the classifier.** Both #32 (removes the already-expired
  Christmas-sale homepage section) and #33 (Cameron-pre-approved GEO fixes: `llms.txt`, Organization
  `sameAs` schema, dated at-a-glance blocks, print-count/cushion accuracy fixes) were verified clean
  first (no `Product` schema, affiliate hrefs/disclosure byte-identical to `main`) then merged with
  no refusal. Re-checked #24/#25/#31 (all log-only `TEAM-LOG.md`+`LESSONS-LEDGER.md` audit entries,
  open since 2026-12-01/04/08) — all three now show `mergeable_state: dirty`; `git merge-tree`
  confirms real content conflicts in both files against current `main`, so none of the three ever
  reaches the classifier to test whether it would still refuse them. Commented on all three
  recommending Cameron rebase-or-close (their content is already captured in later briefings). See
  today's `CEO-BRIEF/LESSONS-LEDGER.md` entries for the open question this creates about what the
  classifier was actually blocking. `database.blotato.io` re-tested directly via `curl` — still an
  explicit 403 at the proxy, unchanged since 2026-12-03; the clean `content-factory/2026-12-06`
  TikTok batch remains unscheduled. Full paginated `list_triggers` diff vs. yesterday: zero change
  (2 pages, 11 entries). Queue runway: Pinterest 195 items/~51 days (healthy), Instagram 31
  items/~10 days (4th day under the 14-day line), TikTok 12 items/~6 days (still under). Disclosure
  spot-check across 236 scheduled Pinterest+Instagram+TikTok posts: 0 gaps. Seat-counter still
  disabled, 38th day.
- **Update 2026-12-09: the classifier now blocks 5 open, clean PRs, not 2 — PR #24 refused an 8th
  consecutive day, PR #25 a 5th, and three brand-new PRs (#31 SEO Ranker's 2026-12-08 audit-log,
  #32 removing the already-expired Christmas-sale homepage section, #33 Cameron-pre-approved GEO
  fixes — llms.txt, Organization `sameAs`, dated "at a glance" blocks, plus real accuracy
  corrections: 41 prints not "thirty," cushion-collection naming) were all refused on their first
  merge attempt today, identical reason, before reaching GitHub.** All five reviewed/re-verified
  clean first (PR #33's diff spot-checked directly — Organization schema only, never `Product`;
  affiliate hrefs/rel/disclosure byte-identical to `main` as its own body claims). Queue runway:
  Pinterest 199 items/~52 days (healthy), Instagram 33 items/~11 days (3rd consecutive day under
  the 14-day line), TikTok 15 items/~7 days (still under, same end-date 12-16 as yesterday's 18).
  Programmatic disclosure spot-check across all 247 live Pinterest+Instagram+TikTok posts: 0 gaps.
  Re-tested `database.blotato.io` at the real-upload level again (presigned URL succeeded; the
  real `PUT` failed — this time an explicit proxy-level 403 tunnel rejection rather than a bare
  connection failure, same substantive block as every day since 2026-12-03). Full paginated
  `list_triggers` diff vs. yesterday: zero change (11 entries, same states). Seat-counter still
  disabled, 37th consecutive day. See today's CEO briefing + `LESSONS-LEDGER.md` entry.
- **Update 2026-12-08: PR #24's merge refused a 7th consecutive day; PR #25's refused a 4th — both
  re-verified clean and unchanged first (same 2-file, log-only diffs as every prior day), then
  refused by the identical classifier reason before reaching GitHub.** No new PR opened today (SEO
  Ranker fires later today, 08:09 UTC, after this briefing; Content Factory not due until
  2026-12-13). Nothing new beyond extending both streaks — see today's Decision Needed #2 for the
  standing, still-unresolved scope question.
- **Update 2026-12-07: PR #24's merge refused a 6th consecutive day; PR #25's refused a 3rd — both
  unchanged, still clean, still log-only. New this run: the same classifier blocked a 3rd distinct
  action type — Content Factory's routine direct-to-`main` log-commit (established practice since
  2026-09-27) was refused on its 2026-12-06 run, found while this session reviewed that branch.**
  Separately, attempted to schedule Content Factory's clean 8/8-SAFEGUARDS-pass TikTok batch via
  the Blotato connector per Standing Job #2 — the presigned-URL step succeeded (as always) but the
  real upload `PUT` to `database.blotato.io` was refused, 403, unchanged since 2026-12-03 — a
  separate, already-documented network block, not the permission classifier. See today's
  `CEO-BRIEF/LESSONS-LEDGER.md` entry and Decision Needed #2 — three blocked action types (PR
  merge, `update_environment`, direct-to-main commit) now read as one structural scope question,
  not three independent incidents.
- **Update 2026-12-06: PR #24's merge refused a 5th consecutive day; PR #25's refused a 2nd —
  both identical reason, before reaching GitHub.** Both PRs unchanged, still clean, still log-only
  (verified the diffs did not move since yesterday). No new PR opened today (SEO Ranker not due
  until 2026-12-08; Content Factory due later today, after this briefing). Nothing new to add to
  the standing finding — see yesterday's and 2026-12-02's entries for the full confirmation detail;
  this just extends the streak. The real news today is the Blotato-queue finding above, not this.
- **Update 2026-12-05: PR #24's merge was refused a 4th consecutive day, and a brand-new PR (#25,
  opened by today's SEO Ranker run at 08:17 UTC) was refused on its very first attempt — same
  classifier, same reason, both before reaching GitHub.** Both verified clean first (PR #24
  unchanged; PR #25 log-only, `TEAM-LOG.md` +68/-0 + `CEO-BRIEF/LESSONS-LEDGER.md` +36/-0, nothing
  site-facing, matches its own PR description). This confirms the gate's unattended-merge problem is
  structural, not specific to PR #24 — every clean PR this routine finds will stack up the same way
  until Cameron decides the mechanism (see today's Decision Needed). Both PRs remain open.
- **Update 2026-12-04: PR #24's merge was refused a 3rd consecutive day, identical reason.** Same
  verification first (diff unchanged, 2 log-only files), then `gh api .../pulls/24/merge` denied
  before reaching GitHub, same as 2026-12-02/03. Still open, still clean, still needs Cameron to
  merge it directly or decide the mechanism per the standing Decision Needed.
- **Update 2026-12-03: PR #24's merge, refused yesterday, was refused again today by the identical
  permission-classifier reason — a 2nd consecutive instance, now meeting this org's standard
  2-instance confirmation bar.** Re-verified the PR's diff first (unchanged: `TEAM-LOG.md` +42/-0,
  `CEO-BRIEF/LESSONS-LEDGER.md` +12/-0, log-only), then `gh api .../pulls/24/merge` was denied
  before reaching GitHub ("Destructive or Unwanted Actions"), same as 2026-12-02. This means
  Standing Job #2's "merge it" clause cannot currently be fulfilled by any unattended firing of
  this routine — not a fluke. PR #24 remains open, needs Cameron to merge it directly. See today's
  `CEO-BRIEF/LESSONS-LEDGER.md` entry and today's Decision Needed.
**Nothing public-facing ships without the CEO reviewing it first.** This supersedes the earlier
"full autonomy, ship without per-action approval" model for anything a customer or the public
actually sees — that model still holds for internal/staged work (drafting, building, QA-ing).
Concretely:
- **Site changes** (seo-ranker, cro, merchandiser): commit to a branch, open a pull request against
  `main`. Do **not** push directly to `main`. The CEO reviews the diff each run and either merges
  it (ships) or comments with what needs fixing.
- **Social content** (content-factory, publisher): build and QA the batch fully, write it to
  `final pins/batches/<id>/` with a manifest (captions, media, target platform/time), but do
  **not** call any Blotato post/schedule tool. The CEO reviews the staged manifest and either
  schedules it (ships) or sends it back with specific feedback.
- **Email/outreach**: unchanged — already staged-only, never auto-send, per the rules below.
- Why: on 2026-09-14 the first live content-factory run built and QA'd 12 real assets correctly,
  then would have published them straight to Blotato with no second look — it was only stopped by
  an unrelated infrastructure failure, not by any review step. That gap is what this closes.
- The CEO's own review is logged (what it approved, what it sent back, why) in its daily briefing
  — this is not a silent gate.
- **Confirmed gap (added 2026-10-06, see `CEO-BRIEF/LESSONS-LEDGER.md`):** two device-bound cloud
  triggers — "Calm oak daily deploy" (`npx wrangler deploy` straight to production from Cameron's
  local folder) and "Calm oak weekly seo post" (a full write-and-publish pipeline with no PR step)
  — structurally bypass this gate by design: neither touches the `Cammyboy11/calmandoak` GitHub
  repo, so the CEO's PR-review step never sees whatever they ship. Confirmed on real firings of
  "daily deploy" (2026-09-28, 2026-10-05, 2026-10-06, 2026-10-07, 2026-10-11, 2026-10-12,
  2026-10-15, 2026-10-16, 2026-10-19, 2026-10-21) — not a one-off. **2026-10-12 firing also confirms "weekly seo post" (which
  can write a brand-new journal article and deploy it straight to production) completed a full run
  on its own due date** (Monday 2026-10-12, 17:54–18:00 UTC), not just fired-then-suspended as on
  most prior weeks — see `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-10-13 entry. No cloud session can
  currently verify what any of the three has shipped (`calmandoak.com` and `database.blotato.io` are
  both still outright unreachable from this sandbox, re-confirmed 2026-10-17). This is a standing
  item for Cameron to decide (disable them, or rework them to go through the same PR/staged-batch
  path every other role follows) — the CEO is not disabling or editing either trigger itself, since
  that's account/trigger-configuration territory.
- **Device-absence window, 2026-11-04/05 (new, see `CEO-BRIEF/LESSONS-LEDGER.md`):** Cameron's
  local device appears to have gone offline starting ~2026-11-04. Three device-bound triggers —
  the daily Pinterest scheduler, "Calm oak daily deploy," and "Calm oak weekly influencer
  outreach" — all show `enabled: false` + `suspension_reason: "device_absent"` as of 2026-11-04,
  the documented auto-suspend behavior, not a new bug. Separately, a real-money one-shot check-in
  — "Calm & Oak Meta ads — 48h approval + quality check," due to fire 2026-11-04T15:00Z to review
  Cameron's new $20/day Meta ad campaign (spend, pixel tracking, cost-per-purchase) — was caught by
  the same device-absence window and never completed (`enabled: false`, `ended_reason` empty, not
  `run_once_fired`). This is a real gap: the one check built specifically to catch wasted ad spend
  or a broken pixel on a live paid campaign did not run on schedule. See 2026-11-05 CEO briefing.
- **Third device-bound trigger found 2026-11-02 (same bypass pattern, lower risk):** a full,
  paginated `list_triggers` pass surfaced "Calm oak weekly influencer outreach"
  (`trig_019bmXoFPymiu6greSvAThiB`, Wed 08:00 Europe/Paris, created 2026-09-25) — it also never
  touches the GitHub repo, so it also sits outside the PR-review gate. Its own output is lower-risk
  than the other two (it writes draft outreach copy + a CSV tracker to Cameron's machine for him to
  review and send himself, not a direct publish), so it's named here for completeness rather than as
  a new escalation. See `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-11-02 entry.
- **Escalated 2026-11-09: 3 of 4 device-bound local triggers suspended simultaneously, a new
  high-water mark (see `CEO-BRIEF/LESSONS-LEDGER.md`).** The daily Pinterest scheduler re-suspended
  overnight despite clean runs on 2026-11-06 and 2026-11-08; "Calm oak weekly seo post" missed its
  Monday 2026-11-09 run for the first time and won't retry until 2026-11-16 if untouched; "Calm oak
  weekly influencer outreach" remains stuck since 2026-11-04. Only "Calm oak daily deploy" is still
  firing clean. Treat this as a signal about Cameron's local device/folder-share connectivity
  generally, not three independent trigger issues — worth him checking the machine directly.
- **Update 2026-11-10: the Pinterest scheduler's re-suspension is now a 4th distinct episode in 6
  days, and the weekly-seo-post "recovery" shipped nothing (see `CEO-BRIEF/LESSONS-LEDGER.md`).**
  The scheduler recovered 2026-11-09 (ran a full real ~4-minute pass), then went `device_absent`
  again overnight, missing its 2026-11-10 06:00 UTC slot. "Calm oak weekly seo post" is no longer
  formally suspended (`enabled: true`) but its 2026-11-09 run lasted ~5s and produced no new
  `seo-ranker/*` branch — confirmed not just inferred. "Calm oak weekly influencer outreach" remains
  stuck since 2026-11-04 (13 days without a real run). Only "Calm oak daily deploy" is both enabled
  and plausibly doing what it's supposed to (its spec allows a legitimate short "no changes" exit,
  unlike weekly-seo-post). Treat the Pinterest-scheduler cycle as this trigger's current normal
  state, not a fresh event each time, until Cameron's connection is fixed directly.
- **Update 2026-11-11: Pinterest scheduler held 2 consecutive clean days before re-suspending a 5th
  time (its longest stretch yet); "weekly influencer outreach" has now actually missed 2 consecutive
  Wednesday runs (`next_run_at` rolled to 2026-11-18), not just forecast to.** Pinterest ran clean
  2026-11-09 and 2026-11-10 (both full ~4-minute passes), then went `device_absent` again overnight,
  missing today's 06:00 UTC slot — queue runway still healthy (23 days) so no same-day business
  impact. Influencer-outreach's pipeline has now produced nothing new in 14 days (last real run
  2026-10-28); see `CEO-BRIEF/LESSONS-LEDGER.md` for both. "Calm oak daily deploy" fires again today
  at 08:30 UTC with real content to deploy for the first time in several days (PR #18 just merged) —
  worth checking tomorrow whether it actually picked that up.
- **Correction, 2026-11-12:** the above "missed 2 consecutive Wednesday runs" read was wrong —
  influencer-outreach actually recovered and fired later on 2026-11-11 (`last_fired_at: 09:20:40Z`,
  ~2h20m late), but only lasted **~5 seconds**, the same too-short-to-have-done-real-work shape
  already confirmed twice on "Calm oak weekly seo post." Net effect on Cameron's actual outreach
  pipeline is unchanged (still 15 days with no confirmed new output), but the mechanism is "fired
  and probably did nothing," not "didn't fire." Separately, "Calm oak daily deploy"'s ~6s run right
  after PR #18 merged is genuinely ambiguous, not a confirmed failure like the other two — its own
  spec has a legitimate instant fast-exit for exactly this unattended-cloud-firing case
  ("computer-use approval unavailable — report needs a click, don't attempt deploy"), which produces
  the identical short duration as an incomplete run. Cameron should check
  `calmandoak.com/journal/japandi-executive-desk/` directly to tell which happened. Pinterest
  scheduler recovered same-day (2026-11-11T09:19:39Z) and ran a full clean ~4-minute pass again this
  morning (2026-11-12T06:13:32–06:17:31Z). See `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-11-12 entries
  for full detail.
- **Update 2026-11-13: Instagram/TikTok now 38 consecutive days dark (since 2026-10-06), the
  longest stretch yet; Pinterest scheduler fired clean this morning (06:10:05–06:12:16Z); the two
  weekly device-bound triggers remain unchanged since their last short runs.** "Calm oak weekly
  seo post" and "Calm oak weekly influencer outreach" haven't fired again since the 2026-11-09/11
  short (~5s) runs already flagged as likely-did-not-complete — both next due later this week
  (11-16, 11-18). "Calm oak daily deploy" hasn't fired yet today (due 08:32 UTC, after this
  briefing); its 2026-11-11 short-run ambiguity (genuinely new content pending vs. a legitimate
  fast-exit) remains unresolved — `calmandoak.com` is still unreachable from this sandbox to check
  directly. Pinterest's own scheduled-post runway is 21 days (2026-11-13→2026-12-04, 105 items),
  still well clear of the 14-day urgent line.
- **Update 2026-11-15: "Calm oak daily deploy" fired its 2026-11-14 08:32 UTC slot — the one with
  genuinely new merged content pending (PR #19) that 2026-11-13/14's notes were watching for — and
  it was still short, ~6s (08:32:40–08:32:47Z).** Same short-duration shape as every prior firing
  of this trigger, now observed once with a "no changes" excuse available (most firings) and once
  with real content pending and no excuse available (this one) — leaning the evidence toward "this
  trigger is not completing its deploy pipeline on any run" rather than the legitimate-fast-exit
  reading, though `calmandoak.com` is still unreachable from this sandbox to confirm directly
  whether the catch-dish fix / executive-desk article are actually live. Instagram/TikTok now 40
  consecutive days dark. Pinterest scheduler fired clean again this morning (06:08:57–06:13:48Z,
  ~4m51s, real work); queue runway 19 days (2026-11-15→2026-12-04). See
  `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-11-15 entry.
- **Update 2026-11-17: "Calm oak daily deploy" fired its 2026-11-16 08:32 UTC slot with Cameron's
  own direct commits (shop pointers, homepage, Amazon-link audit, first 38 Looks pages — all on
  `main` hours earlier) sitting pending, and was still short, ~4.7s (08:32:48–08:32:52Z).** This is
  now the 2nd instance of genuinely-new-content-pending + still-short-run, with no PR-timing
  ambiguity this time — see `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-11-17 entry. Reading this trigger
  the same way as "weekly seo post" and "weekly influencer outreach" from here (short run = likely
  did not complete) rather than treating it as an open question each time.
- **Update 2026-11-18: a 3rd consecutive instance — "Calm oak daily deploy" fired its 2026-11-17
  08:32 UTC slot with Cameron's entire 2026-11-16 batch of direct commits (shop-quieten pop-up
  removal, sale-bar simplification, 404 wiring, internal-file unpublish, journal footer repairs,
  disclosure/rel=sponsored fixes) pending, and was still short, ~6s (08:32:39–08:32:45Z).** Three
  for three now on "genuinely new content pending, still short" — this is no longer treated as an
  open question in this briefing's execution-integrity check; see today's Decision Needed line and
  `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-11-18 entry. Separately, "Calm oak weekly influencer
  outreach" went `device_absent` again overnight (`updated_at: 2026-11-18T07:10:18Z`), missing its
  own Wednesday cron slot today — its last genuinely productive run remains 2026-10-28 (3 weeks
  dark in substance, even though it technically "fired" once on 2026-11-11). The daily Pinterest
  scheduler also re-suspended overnight (`updated_at: 2026-11-18T06:08:30Z`) after running clean
  2026-11-17 — queue runway still healthy at 16 days (2026-11-18→2026-12-04), not urgent.
- **Update 2026-11-19: direct, same-minute proof that device-absence does NOT explain "Calm oak
  daily deploy" or "Calm oak weekly influencer outreach" — a stronger evidentiary class than the
  duration pattern alone (see `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-11-19 entry).** At
  2026-11-18T11:06–11:07 UTC all three device-bound triggers fired within the same minute,
  recovering together; the Pinterest scheduler did a real ~6m48s pass proving the device was
  online, while daily-deploy (~7s) and weekly-influencer-outreach (~6s) were still short at the
  same moment on the same machine. Recommend an attended, watch-the-screen test-fire of either
  trigger next, rather than another unattended cloud firing — connectivity is no longer the open
  question for this pair, the trigger's own pipeline is. Pinterest scheduler re-suspended again
  overnight regardless (`updated_at: 2026-11-19T06:08:33Z`); queue runway down to 15 days
  (2026-11-19→2026-12-04), still above the 14-day line but closer. Seat-counter still disabled,
  17th day.
- **Update 2026-11-20: Pinterest scheduler ran a full clean real pass this morning
  (06:08:17–06:15:23Z, ~7min, `SUCCEEDED`), currently enabled with no same-day re-suspension visible
  yet; queue runway now 14 days (2026-11-20→2026-12-04), the lowest point yet, right at the edge of
  the urgent line without yet crossing it.** "Calm oak daily deploy" fired 2026-11-19 (~5s) but with
  no new site-facing content pending since the prior day's fire, so it is not a new discriminating
  data point either way. "Calm oak weekly seo post" (last fire 2026-11-16, ~6s) confirmed via branch
  absence to have shipped nothing, consistent with the standing rule. Directly re-tested the
  `database.blotato.io` block at the real-upload level this run (a presigned URL was requested
  successfully; the actual `PUT` upload to it was still refused, 403, same host) — see
  `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-11-20 entry. Seat-counter still disabled, 18th day.
- **Update 2026-11-21: Instagram posted twice on 2026-11-20 (17:31 and 12:00 UTC) — the first
  Instagram activity in 45 days (last prior publish 2026-10-06) — with zero TEAM-LOG/ledger entry
  anywhere explaining it, the same "Cameron's own direct action, no paper trail" shape as the
  2026-10-16 entry below, now on a 2nd distinct channel (Blotato publishing, not git).** Both posts
  are on-brand and compliant (the affiliate one carries the full FTC disclosure sentence; the
  second, a DTC tapestry post with no Amazon link, needs none). Neither matches any content-factory
  batch or cloud trigger this session can see — a full paginated `list_triggers` pass found no
  Calm & Oak Instagram-publishing trigger at all, so this was most likely Cameron scheduling
  directly via the Blotato dashboard himself (his prerogative, not a review-gate bypass in the
  agent sense). TikTok remains dark since 2026-10-06, now 46 consecutive days — `active` flag above
  still contradicted for TikTok specifically, resolved for Instagram. Separately, the daily
  Pinterest scheduler's queue runway crossed under the 14-day urgent line for the first time:
  13 days (2026-11-21→2026-12-04), down from 14 yesterday. See
  `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-11-21 entry and today's CEO briefing.
- **Update 2026-11-22: the Instagram pipeline is now a sustained ~daily cadence, not a 2-post
  blip — 7 compliant posts since 2026-11-20 (2 more scheduled later today), still zero matching
  trigger anywhere; Pinterest runway dropped a 2nd consecutive day under the urgent line, to 12.**
  `blotato_list_posts` shows Instagram posts at 2026-11-20 12:00/17:31, 2026-11-21 12:01/17:31,
  2026-11-22 00:30 (published) plus 2026-11-22 12:00/17:30 (scheduled) — every monetized one
  carries the full FTC disclosure sentence, every DTC-only one correctly carries none. A 2nd full
  paginated `list_triggers` pass (`has_more: false`) still finds no Calm & Oak Instagram trigger —
  see `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-11-22 entry (now past the "needs one more instance"
  bar). Separately, Pinterest's scheduled-post runway is unchanged in absolute end-date
  (2026-12-04) but one day closer: 12 days (2026-11-22→2026-12-04) — Content Factory's weekly run
  (due today 12:00 UTC, after this briefing) is the one to watch for whether it actually builds
  Pinterest content this time. TikTok still dark, now 47 consecutive days. Seat-counter still
  disabled, 20th day.
- **Update 2026-11-24: Pinterest runway hit a new all-time low, 10 days, still against the same
  unchanged 2026-12-04 end-date; the 2026-11-22 refill batch remains unscheduled for a 2nd day.**
  Content Factory is not due again until 2026-11-29, so no new batch is coming to offset this
  before then. "Calm oak weekly seo post" turned out to have recovered later on 2026-11-23
  (09:23 UTC, ~5s) after the prior briefing read it as missing its slot outright — it still shipped
  nothing (confirmed via branch-absence), just via its usual late-recovery-then-short-run shape
  rather than a genuinely new failure mode — see `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-11-24 entry.
  Instagram pipeline now a 5th consecutive day (new reel 2026-11-24T00:31 UTC), still no matching
  trigger on a 4th full paginated check. TikTok still dark, now 49 consecutive days. Seat-counter
  still disabled, 22nd day.
- **Update 2026-11-25: SEO Ranker's 2026-11-24 run (PR #22) merged clean — log-only, full sitewide
  audit came back clean, and a real PDF-rebuild blocker (Chromium's print pipeline re-encoding
  photos, inflating file size 6-13x) was pinned down precisely but correctly not shipped.** Pinterest
  runway hit a new all-time low, 9 days (2026-11-25→2026-12-04), the 6th consecutive day under the
  14-day line, with the 2026-11-22 refill batch now unscheduled for a 3rd day — re-tested the
  `database.blotato.io` upload block directly again this run (presigned URL succeeds, the `PUT`
  still refused with a proxy-level 403 tunnel failure) — unchanged. **"Calm oak weekly influencer
  outreach" fired exactly on its scheduled slot today (not late, not device-absent) and still only
  lasted ~5s** — the strongest evidence yet that this trigger's problem is its own pipeline, not
  Cameron's device connectivity (see `CEO-BRIEF/LESSONS-LEDGER.md`'s 2026-11-25 entry); now 28 days
  dark in substance since its last real run (2026-10-28). Instagram pipeline now a 6th consecutive
  day (new microseason post 2026-11-25T00:30 UTC), still no matching trigger on a 5th full paginated
  check. TikTok still dark, now 50 consecutive days. Seat-counter still disabled, 23rd day.
- **Update 2026-11-26: Pinterest's queue runway jumped from an all-time-low 9 days to ~18-19 days
  (94 items through 2026-12-14) overnight, with no mechanism this session can verify — the daily
  scheduler's own spec can't account for a jump this size in one run, and the staged
  `content-factory/2026-11-22` batch's products don't appear anywhere in the new queue.** See
  today's `CEO-BRIEF/LESSONS-LEDGER.md` entry and today's Decision Needed. Good news for the urgent
  runway line, but needs Cameron's confirmation like the still-open Instagram-pipeline question.
  Instagram pipeline continues (7th consecutive day, still no matching trigger). TikTok still dark,
  now 51 consecutive days. Seat-counter still disabled, 24th day.
- **Update 2026-11-27: three device-bound local triggers disabled, a fourth deleted, in the same
  ~40-second window yesterday afternoon — a new and categorically different event from the
  device-absence cycle tracked above since 2026-09-27.** Via `list_triggers`: the daily Pinterest
  scheduler, "Calm oak weekly seo post," and "Calm oak weekly influencer outreach" all show
  `enabled: false` with `suspension_reason: ""` (empty — NOT the usual `device_absent`) and
  `updated_at` within 2026-11-26T13:19:00–13:19:38Z of each other; "Calm oak daily deploy"
  (`trig_01V3tLwPWo2k4HeJf5mZL65P`) is gone outright — `get_trigger` returns "not found." No
  TEAM-LOG/ledger entry explains it. Read as a deliberate, coordinated action (most likely Cameron
  retiring the local-device automation stack via the dashboard), not a connectivity blip — but
  named as a Decision Needed for confirmation, not asserted as fact; see 2026-11-27 CEO
  briefing/ledger. Separately, Pinterest's queue grew again overnight to 114 items / 22 days
  (through 2026-12-19), and this run read the actual new content: a coherent Skov/Snow Crane/
  Winter Berry/Midnight Pine/Hearth Plaid table-linen holiday campaign — most likely Cameron's own
  direct seasonal push, which would also explain disabling the scheduler that fed the same queue.
  Instagram pipeline continues (8th consecutive day, still no matching trigger). TikTok still dark,
  now 52 consecutive days. Seat-counter still disabled, 25th day.
- **Update 2026-11-30: TikTok's 54-day dark streak (since 2026-10-06) ended — the first item in its
  unexplained forward queue actually published, 2026-11-29T18:01:56Z ("Japandi explained one word
  at a time... Part 1 of 7"), and the queue has since grown to 10 items through 2026-12-08.** Same
  "coherent, on-voice, correctly-disclosed, no matching trigger" signature already tracked on
  Pinterest and Instagram, now confirmed to actually ship, not just sit scheduled — strengthens the
  case for one unidentified source feeding all three channels rather than three separate mysteries.
  Instagram's own pipeline remains stopped a 3rd consecutive day (0 scheduled, last publish
  2026-11-27). Content Factory's weekly run fired on schedule 2026-11-29T12:05 UTC (real ~8.5min
  run) and staged a clean, SAFEGUARDS-8/8-pass 8-piece Instagram-only batch
  (`content-factory/2026-11-29`) deliberately avoiding both the full Pinterest queue and the
  TikTok mystery queue — reviewed this run, re-confirmed `database.blotato.io` PUT uploads still
  403 at the real-upload level, so still not schedulable from this session. Proposed adding
  `database.blotato.io` + `calmandoak.com` to this environment's network allowlist via
  `update_environment` this run — refused for lack of a person present to approve on an unattended
  firing; Cameron can approve it by running this routine attended ("Run now") or by adding the
  hosts directly under environment Network settings. No Calm & Oak trigger changed state since
  2026-11-26/27 (full diff against yesterday's readout, clean). Seat-counter still disabled, 28th
  day (see note above — this log itself skipped 2026-11-28/29).
- **New, distinct pattern observed 2026-10-16 (raw, 1st instance — see `CEO-BRIEF/LESSONS-LEDGER.md`
  2026-10-17 entry):** a separate, non-trigger local/interactive session (co-authored "Claude Fable
  5.1," session `01AjRB6YBz4AZqsgwH1uX7PB`) pushed 5 commits **directly to `main` via git** between
  17:25–19:23 UTC — not through any specialist agent's PR path, and not through either device-bound
  trigger above. This is Cameron's own direct work (he owns the repo and can push to it himself;
  not a specialist-agent review-gate bypass), but it shipped a substantial, monetized change (53 new
  `shop/looks/*` pages with Amazon/Awin links, `shop/prints/*` + `shop/sets/*` redirected to
  `shop.calmandoak.com`) with **zero `TEAM-LOG.md` entry** — discovered only by reading `git log`
  directly. Spot-checked for compliance (disclosure block, `rel="sponsored nofollow noopener"`,
  `tag=calmandoak-20`) on a sample and it passed, but this was not a full SAFEGUARDS sweep of all 53
  pages. Not promoting a rule yet (1st instance) — flagging so a future SEO-ranker run treats
  `shop/prints/*`/`shop/sets/*` as redirects, not missing/broken pages, and so this doesn't recur
  silently.

**Promoted 2026-11-13 (see `CEO-BRIEF/LESSONS-LEDGER.md`, confirmed 2026-11-09):** when more than
one device-bound local trigger is suspended at the same time, treat it as a signal about Cameron's
local device/folder-share connectivity generally — worth him checking the machine directly — not as
several independent trigger issues to evaluate and recover one by one. Each trigger's own
`updated_at`/`suspension_reason` still needs checking individually before assuming a shared
suspension event implies a shared recovery (per the 2026-11-07 per-folder-share finding already
on record above), but the root cause worth naming to Cameron is the connection, not the trigger.

## Trigger-change logging (promoted 2026-10-14, see LESSONS-LEDGER.md)
Any session that creates, enables, disables, or otherwise materially changes a recurring cloud
trigger logs it (TEAM-LOG.md or ORG-CHART.md) in the same session. Confirmed as a recurring gap
across 4+ independent instances (2026-09-14, -16, -25/26, -27) — triggers appearing, disappearing,
or changing state with zero paper trail, discovered cold by the next day's execution-integrity
check instead of being explained in advance. **Known exception, not a bug:** the daily Pinterest
scheduler (`trig_0144Cg9HoKeXhET21YLSDVbk`) auto-suspends with `suspension_reason: "device_absent"`
whenever Cameron's local device disconnects, and auto-resumes when it reconnects — this is expected,
machine-logged behavior (confirmed 2026-09-27, repeatedly re-observed since), not an undocumented
manual toggle, and does not need a TEAM-LOG line each time it happens.

## Content-factory pipeline notes (promoted 2026-10-14, see LESSONS-LEDGER.md)
- **Pre-flight:** `node_modules/` is gitignored and absent on a fresh clone even though
  `ffmpeg-static` is a listed `package.json` dependency — run `npm install ffmpeg-static --no-save`
  before using `_pin-to-reel.js`/`_add-audio-bed.js` (no registry egress issue, confirmed working
  every time since 2026-09-27).
- **Branch ASIN overlap:** before finalizing a batch, check every other open `content-factory/*`
  branch's manifest for ASIN overlap, not just the live Blotato queue — two independently-built
  batches (09-20, 09-27) shipped the same ASIN before anyone checked (found 2026-09-27).
- **Reusable tooling lands on `main`, not a batch branch:** a batch branch's "promoted to a standing
  helper" claim (e.g. `_asin-to-pin.js`) does not actually reach `main` unless merged — content-factory
  batch branches never get merged, only reviewed and scheduled. A genuinely reusable pipeline script
  should ship via its own small PR directly, the same review path seo-ranker already uses for code,
  not get silently re-added to every new batch branch (confirmed recurring 2026-10-04, 2026-10-11).

## Learning loop (added 2026-09-14)
If you observe something real this run — a mistake, a pattern, a fix that worked — append one
line to `CEO-BRIEF/LESSONS-LEDGER.md` (schema is in that file). You don't need to act on it beyond
logging it; the CEO consolidates confirmed patterns into real rules monthly (see
`CEO-BRIEF/LEARNING-LOOP.md`). Exception: disclosure requirements, the ASIN quality bar, brand
voice, and everything in "Always escalate" above are never subject to this loop — no observed
metric improvement justifies loosening them; that requires Cameron directly.
