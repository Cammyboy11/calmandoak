# Content Factory batch — 2026-12-06

**Platform:** TikTok only, this run. Not calling any Blotato post/schedule/upload tool, per the
2026-09-14 public-facing review gate (re-confirmed in today's `CONTROL.md`, "Public-facing review
gate" section) — this manifest is the deliverable; Cameron reviews and schedules it from a session
that can reach Blotato's upload host.

## Pre-flight (per CONTROL.md + LESSONS-LEDGER + today's instruction)
- Read `CONTROL.md` in full, including the "Public-facing review gate" section. `PAUSE: false` —
  proceeding.
- Read `CEO-BRIEF/LESSONS-LEDGER.md` (consolidation history + recent raw entries) and
  `SAFEGUARDS.md` in full before building anything.
- Confirmed (`cat .gitignore`) that `final pins/`, `01-brand-assets/` through `05-products-by-day/`,
  and `Pin Copy Library*.md` are gitignored/local-only and genuinely absent on this fresh clone —
  fell back to tracked `assets/img/products-cropped/p-<ASIN>.jpg` and reconstructed voice from
  `CONTROL.md`'s brand-voice section + the live TikTok queue's own caption style (pulled via
  `blotato_list_posts`, status=scheduled, 2026-12-06→12-16 — short declarative lines, "#ad" +
  the exact disclosure sentence below on every affiliate post, none on DTC-only posts).
- `database.blotato.io` egress: not tested this run — not calling any Blotato post/upload tool this
  week, so nothing new to confirm about the standing block.
- **Cross-checked `CONTROL.md`'s platform-pause flags against live Blotato data, per today's
  instruction.** `blotato_list_accounts` confirms 3 connected accounts (Instagram, Pinterest,
  TikTok), matching the 3 platforms `CONTROL.md` names as `active`. No contradiction found this
  run on the connection level — the standing contradiction already on record (Instagram/TikTok
  publishing activity with zero matching Calm & Oak trigger, see `CONTROL.md`'s 2026-12-06 entry)
  is a *trigger-attribution* question, not an account-connection one; not re-litigated or resolved
  here, per today's instruction to note contradictions rather than resolve them.
- **`_add-audio-bed.js` / `_pin-to-reel.js` syntax-checked by reading both in full before use** —
  no issues found in either script this run (the same read the 2026-11-29 batch did). **Unlike
  2026-11-29, the video pipeline actually ran this time**: `npm install ffmpeg-static --no-save`
  completed cleanly (no permission-classifier denial this run — that blocker did not recur).
  Rendered a test clip first (`_pin-to-reel.js` on `p-B073LCNMML.jpg`, 6s) and inspected an
  extracted mid-clip frame directly before committing to the full batch — no stretch/distortion
  from the non-2:3 source images (most tracked product photos are 4:5, not the 2:3 the script's
  own comment assumes; confirmed visually that the zoompan/overlay chain crops rather than
  stretches). Then ran `_add-audio-bed.js` on the same test clip and verified **both** the video
  and the muxed AAC audio stream directly with `ffprobe` (`h264` video + `aac` audio, matching
  ~6s durations) before building all 8 pieces the same way — not just trusting the script's own
  "OK" exit message. All 8 final files re-verified the same way (see table below) before writing
  this manifest.
- `blotato_list_accounts`: 3 accounts connected — Instagram, Pinterest, TikTok. Matches
  `CONTROL.md`'s three named platforms.
- **Queue runway check (why TikTok, not Pinterest/Instagram) — `blotato_list_posts`, live, this
  run, explicit wide `since`/`until` window to avoid the documented default-7-day-window trap
  (see `LESSONS-LEDGER.md`'s 2026-11-09 entry):**
  - **Pinterest:** 214 scheduled items, 2026-12-06T15:05Z → 2027-01-30T21:05Z (~55-day runway).
    Comfortably full — not rebuilding this channel. (Higher than `CONTROL.md`'s own same-morning
    reading of 122 items/→12-30 — the queue apparently grew further between that briefing and this
    run; flagging the discrepancy, not resolving it, consistent with today's instruction.)
  - **Instagram:** 44 scheduled items, 2026-12-06T17:30Z → 2026-12-20T00:30Z (~14-day runway) —
    right at the edge of the 14-day urgent line, not yet under it.
  - **TikTok: 24 scheduled items, 2026-12-06T14:00Z → 2026-12-16T18:00Z (~10-day runway)** — the
    only one of the three platforms actually **under** the 14-day urgent line this run, per
    `CONTROL.md`'s own 2026-12-06 entry ("now itself under the 14-day urgent line despite the 6x
    volume growth"). This is the channel this batch targets.
  - **Known tension, named not resolved:** this TikTok queue is the same "unidentified source"
    queue `CONTROL.md` and `LESSONS-LEDGER.md` have flagged repeatedly since 2026-11-29 — coherent,
    on-voice, correctly-disclosed content with no matching Calm & Oak trigger. Prior batches
    (2026-11-29) deliberately avoided adding to TikTok specifically *because* it wasn't short on
    runway and piling onto an opaque queue risked collision. That reasoning no longer applies
    unchanged: TikTok is now the single platform genuinely short on runway by the live numbers, so
    building here serves a real, measurable gap rather than adding to a channel that's already
    full. Still flagging the mystery-source question for Cameron rather than treating runway alone
    as full resolution — he may prefer to hold this batch and let the unidentified source keep
    feeding TikTok rather than mixing two sources into one queue; that's his call to make from the
    manifest, not this run's to make unilaterally.
- **Branch ASIN-overlap check:** pulled all 11 open `content-factory/*` branches (09-20 → 11-29)
  and extracted every `/dp/ASIN` from each branch's own manifest — 77 ASINs total (including the
  known-degraded `B0DRHQ1FKP`). All 8 ASINs below were checked against that exclusion list: zero
  overlap.

## Sourcing
All 8 videos are built from tracked, already-live site assets
(`assets/img/products-cropped/p-<ASIN>.jpg`), each paired with an ASIN currently live on a real
`journal/`/`shop/` page (grepped directly for `amazon.com/dp/<ASIN>` across `journal/`, `shop/`,
`assets/the-edit/` before selecting — not invented, not reused from a degraded ASIN). Per
SAFEGUARDS Check 10 (reuse an already-verified ASIN when Amazon can't be re-checked live from this
sandbox), all 8 are reused from existing site product cards; none is `B0DRHQ1FKP`.

**Every candidate image was opened and visually inspected before selection** (SAFEGUARDS Check 1),
not matched by filename/alt text alone. One initial candidate (from a pool of 9 opened) was
rejected this way:
- `B016CQ2RR4` (collapsible bamboo dish rack, `shop/looks/the-shaker-kitchen`) — the tracked photo
  is a raw Amazon listing image with a printed marketing hangtag graphic ("DISH DRYING RACK /
  COMPACT STORAGE") baked into the frame. The product class matches the ASIN correctly, so this
  isn't a SAFEGUARDS Check 1 failure in the strict picture-product sense, but it fails the same
  publication-quality bar the 2026-11-22/29 batches used to reject cutout-artifact images —
  a listing-style hangtag graphic reads as a repost of an Amazon ad, not Calm & Oak's own editorial
  photography, and would look out of place next to the brand-voice-consistent clips around it.
  Dropped and replaced with `B0DQKDJVBK` (walnut fluted sideboard), a clean lifestyle photo from
  the same general storage-furniture category.

## The 8 pieces

| # | ASIN | Product | Source page | Video | SAFEGUARDS 1/3/4/5/7 | ffprobe (v/a streams) | Proposed (UTC) |
|---|------|---------|--------------|-------|------------------------|------------------------|-----------------|
| 1 | B000NPOMY2 | Winsome Mission fold-away wall desk, natural beechwood | journal/best-japandi-desks | media/tt-B000NPOMY2.mp4 | PASS/PASS/PASS/PASS/PASS | h264 9.00s / aac 8.99s | 2026-12-17T18:00Z |
| 2 | B073LCNMML | Leick Salem solid oak nightstand, drawer + shelf | journal/best-japandi-nightstands | media/tt-B073LCNMML.mp4 | PASS/PASS/PASS/PASS/PASS | h264 9.00s / aac 8.99s | 2026-12-18T18:00Z |
| 3 | B06XDRHW7H | nuLOOM Ashli handwoven jute runner | journal/japandi-materials-palette | media/tt-B06XDRHW7H.mp4 | PASS/PASS/PASS/PASS/PASS | h264 9.00s / aac 8.99s | 2026-12-19T18:00Z |
| 4 | B07HQMZ7HH | Expandable bamboo drawer dividers | journal/storage-that-doesnt-look-like-storage | media/tt-B07HQMZ7HH.mp4 | PASS/PASS/PASS/PASS/PASS | h264 9.00s / aac 8.99s | 2026-12-20T18:00Z |
| 5 | B07NC75L8R | Creative Co-Op matte stoneware planter, $30 | journal/300-dollar-sunday-porch | media/tt-B07NC75L8R.mp4 | PASS/PASS/PASS/PASS/PASS | h264 9.00s / aac 8.99s | 2026-12-21T18:00Z |
| 6 | B0822WGD4S | Mellanni 100% cotton percale fitted sheet, white | journal/linen-vs-cotton-vs-wool | media/tt-B0822WGD4S.mp4 | PASS/PASS/PASS/PASS/PASS | h264 9.00s / aac 8.99s | 2026-12-22T18:00Z |
| 7 | B0C15LG7J8 | Solid-pine console table, pecan finish | journal/honest-materials | media/tt-B0C15LG7J8.mp4 | PASS/PASS/PASS/PASS/PASS | h264 9.00s / aac 8.99s | 2026-12-23T18:00Z |
| 8 | B0DQKDJVBK | Smuxee walnut fluted-front sideboard | journal/sofa-buying-guide | media/tt-B0DQKDJVBK.mp4 | PASS/PASS/PASS/PASS/PASS | h264 9.00s / aac 8.99s | 2026-12-24T18:00Z |

**Schedule logic:** the live TikTok queue (`blotato_list_posts`, this run) runs through
2026-12-16T18:00Z. These 8 continue at one post/day, same 18:00 UTC slot already used repeatedly
in the live queue, starting 2026-12-17 (the day after the existing queue ends) through 2026-12-24 —
extending TikTok's runway from ~10 days to ~18 days, clearing the 14-day urgent line. Rate ceiling
respected (1/day, well under the 5/day/platform max).

## Captions (exact text, per piece)

**1. B000NPOMY2 — Winsome Mission fold-away wall desk**
> A fold-away desk for a one-room apartment: closed, it reads as a plain wood cabinet on the wall. Open the drawer front down and it's a full desk. Solid beechwood, nothing to assemble against a stud wall. #ad
>
> #foldawaydesk #smallspacedesk #japandi #homeoffice #amazonfinds
>
> Amazon affiliate links in bio. As an Amazon Associate we earn from qualifying purchases.

**2. B073LCNMML — Leick Salem solid oak nightstand**
> A nightstand that's actually solid oak, not oak-look laminate: one drawer up top, open shelf below for whatever you're mid-way through reading. Warm honey finish, no hardware to swap out. #ad
>
> #oaknightstand #bedroomdecor #japandi #solidwood #amazonhome
>
> Amazon affiliate links in bio. As an Amazon Associate we earn from qualifying purchases.

**3. B06XDRHW7H — nuLOOM Ashli handwoven jute runner**
> The kitchen rug test: does it look like a rug, or like carpet trying to be one? Handwoven jute passes — rough texture, natural variation, the one floor fibre that earns its keep in a high-traffic run. #ad
>
> #juterunner #kitchendecor #japandi #naturalfibre #amazonhome
>
> Amazon affiliate links in bio. As an Amazon Associate we earn from qualifying purchases.

**4. B07HQMZ7HH — Expandable bamboo drawer dividers**
> Open any drawer in our house and it looks like this: everything in its own bamboo lane, nothing sliding to the back. Expandable, so one set fits drawers of different widths. #ad
>
> #drawerorganization #bambooorganizer #japandi #declutter #amazonfinds
>
> Amazon affiliate links in bio. As an Amazon Associate we earn from qualifying purchases.

**5. B07NC75L8R — Creative Co-Op matte stoneware planter, $30**
> One oversized stoneware planter, $30, matte white, nothing else in the corner. A single dried branch is doing all the work — the pot just needs to be big and plain enough to disappear. #ad
>
> #stonewareplanter #japandi #plantstyling #minimalistdecor #amazonhome
>
> Amazon affiliate links in bio. As an Amazon Associate we earn from qualifying purchases.

**6. B0822WGD4S — Mellanni cotton percale fitted sheet, white**
> Percale over sateen, every time, in a warm room: crisp instead of clingy, and it only gets softer with washing. White, on an oak frame, is most of the bedroom in two ingredients. #ad
>
> #percalesheets #bedroomdecor #japandi #cottonsheets #amazonhome
>
> Amazon affiliate links in bio. As an Amazon Associate we earn from qualifying purchases.

**7. B0C15LG7J8 — Solid-pine console table, pecan finish**
> An entryway console earns its spot with three things on top, not ten: one lamp, one framed print leaned rather than hung, one vase with a bare branch. Solid pine, pecan finish, tapered A-frame legs. #ad
>
> #entrywaydecor #consoletable #japandi #solidwood #amazonhome
>
> Amazon affiliate links in bio. As an Amazon Associate we earn from qualifying purchases.

**8. B0DQKDJVBK — Smuxee walnut fluted-front sideboard**
> Fluted fronts catch the light a flat door never does — this walnut sideboard changes with the time of day. Two doors, closed storage, nothing on top but what you actually use this week. #ad
>
> #fluteddetailing #walnutfurniture #japandi #livingroomdecor #amazonhome
>
> Amazon affiliate links in bio. As an Amazon Associate we earn from qualifying purchases.

## SAFEGUARDS gate detail (all 8 pieces, 8/8 PASS)
1. **Picture-product match:** every image opened and confirmed to depict exactly the product class
   the linked ASIN sells, at the correct sub-feature (solid oak vs. laminate, fold-away vs. fixed,
   fluted vs. flat-front) — see the one rejected candidate above for the one case this check caught.
2. **Section/title-product match:** n/a — single-product clips, no section headers.
3. **ASIN brand bar:** cannot re-verify stars/reviews/stock live (`amazon.com` egress blocked from
   this sandbox, standing condition) — all 8 are inherited-verified per SAFEGUARDS Check 10: each
   was already live on a real site page with its own prior verification, not freshly asserted here.
4. **Caption-image match:** every caption describes only what the clip actually shows (no invented
   price except the one, $30 planter, verified directly from its own article's own `<h2>` price
   heading — every other caption avoids citing a number this run could not verify).
5. **Image file resolution:** all 8 source JPGs confirmed present on disk before use
   (`assets/img/products-cropped/p-<ASIN>.jpg`, see Sourcing above).
7. **FTC disclosure presence:** all 8 captions carry the exact disclosure sentence used on the live
   TikTok queue ("Amazon affiliate links in bio. As an Amazon Associate we earn from qualifying
   purchases.") plus `#ad`, matching every monetized post already live on this account. No DTC-only
   pieces in this batch, so no disclosure-free posts to check for correctness the other way.

## Video pipeline detail
- Pre-flight: `npm install ffmpeg-static --no-save` (no `node_modules`, gitignored and absent on
  this fresh clone per the standing pipeline note) — completed cleanly this run.
- `_pin-to-reel.js <src> <raw.mp4> 9` — 9-second 1080×1920 clip per piece: blurred fill background,
  sharp centered foreground with a slow Ken Burns push, fade in/out. Does not alter the product
  shown (same vetted frame the picture-product check ran on).
- `_add-audio-bed.js <raw.mp4> <final.mp4> 9` — mux a generated ambient singing-bowl-style pad
  (owned/royalty-free, no licensing) under the clip, `-shortest` so it tracks the clip length.
- Every one of the 8 final files re-verified with `ffprobe -show_entries stream=codec_type,
  codec_name,duration` directly (not just trusting the script's console "OK") — all 8 show
  `h264` video (9.00s) + `aac` audio (8.99s), table above.
- Total `media/` payload: ~19 MB for 8 clips.

## What needs Cameron
- **Review and schedule (or send back) this batch** from a session that can reach Blotato's upload
  host — `database.blotato.io` is still blocked from this sandbox (standing condition, not
  re-tested this run since no upload was attempted).
- **The TikTok mystery-queue tension named above**: this batch adds 8 pieces to the same queue an
  unidentified source has been filling since 2026-11-29. Worth deciding whether to schedule this
  batch alongside that source, hold it, or use it as a prompt to finally identify the source,
  rather than this routine deciding unilaterally.
- **The Pinterest discrepancy named above** (122→12-30 in this morning's CEO briefing vs. 214→
  2027-01-30 read live this run, same day) — likely just query-window/timing noise between two
  runs hours apart, but flagged rather than silently reconciled.
