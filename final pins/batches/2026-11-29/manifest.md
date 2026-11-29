# Content Factory batch — 2026-11-29

**Platform:** Instagram only, this run. Not calling any Blotato post/schedule/upload tool, per the
2026-09-14 public-facing review gate (confirmed still active in `CONTROL.md`'s "Public-facing
review gate" section, most recently re-confirmed in today's 2026-11-29 CEO briefing) — this
manifest is the deliverable; Cameron reviews and schedules it from a session that can reach
Blotato's upload host.

## Pre-flight (per CONTROL.md + LESSONS-LEDGER + today's instruction)
- Read `CONTROL.md` in full, including the "Public-facing review gate" section. `PAUSE: false` —
  proceeding.
- Read `CEO-BRIEF/LESSONS-LEDGER.md` (consolidation history + recent raw entries) and
  `SAFEGUARDS.md` in full before building anything.
- Confirmed (`find`/`ls`) that `final pins/`, `01-brand-assets/` through `05-products-by-day/`, and
  `Pin Copy Library*.md` are gitignored/local-only and genuinely absent on this fresh clone — fell
  back to tracked `assets/img/products-cropped/p-<ASIN>.jpg` and reconstructed voice from
  `CONTROL.md`'s brand-voice section + the existing live Instagram queue's own caption style
  (pulled via `blotato_list_posts`, status=published, 2026-11-24→27 — narrative paragraph captions,
  "Save this"/"Shop ... link in bio" CTAs, exact disclosure sentence below, matched not reworded).
- `database.blotato.io` egress: not tested this run — not calling any Blotato post/upload tool this
  week, so nothing new to confirm about the standing block.
- **`_add-audio-bed.js` / `_pin-to-reel.js` syntax-checked by reading both in full before use** —
  no issues found in either script. **Could not actually run the video pipeline this session**:
  `npm install ffmpeg-static --no-save` (the documented pre-flight step) was blocked by this
  session's own sandbox permission layer ("Undermining Oversight" classifier denial), not by a
  registry/egress problem like every prior instance of this pre-flight note. This is a new, distinct
  blocker from the one `CONTROL.md`'s content-factory pipeline notes already document — logged to
  `TEAM-LOG.md`/`LESSONS-LEDGER.md` below. **Net effect: this batch is 8 static image pieces, no
  Reels, where a mixed static/video batch was the original intent.**
- `blotato_list_accounts`: 3 accounts connected — Instagram, Pinterest, TikTok. Matches
  `CONTROL.md`'s three named platforms.
- **Queue runway check (why Instagram, not Pinterest/TikTok) — `blotato_list_posts`, live, this
  run:**
  - **Pinterest:** 133 scheduled items, 2026-11-29T15:05Z → 2026-12-25T21:05Z (~26-day runway,
    the holiday table-linen campaign already flagged in `CONTROL.md`'s 2026-11-26/27 entries and
    today's briefing). Comfortably full — not rebuilding this channel.
  - **TikTok:** 0 published since 2026-10-06, but a **10-item scheduled queue now exists**
    (2026-11-29T18:00Z → 2026-12-08T18:00Z) that did not exist as of yesterday's briefing (which
    saw 6). This is the same "coherent, on-voice, correctly-disclosed content with no matching
    agent/trigger" signature already flagged on Pinterest (2026-11-26/27) and Instagram
    (2026-11-20→27) — now a 3rd channel, already named a Decision Needed in today's 2026-11-29 CEO
    briefing (not re-litigated here). Per this run's own instruction ("don't rebuild a channel
    that's already full") and the standing branch-overlap caution, **not building new TikTok
    content this week** — piling onto an already-queued, unexplained pipeline risks caption/ASIN
    collision with content this session can't fully see, and the channel isn't short on runway
    regardless of the `active`-flag-vs-dark-publishes contradiction (flagged, not resolved, same as
    every prior run).
  - **Instagram: 0 scheduled items**, confirmed via direct `blotato_list_posts` query
    (2026-11-29→2027-03-01, empty). The unexplained ~daily publishing cadence (2026-11-20→27, 9
    posts) that fed this channel has now stopped for 2 consecutive days per today's CEO briefing —
    independently reconfirmed here. **This is the channel actually short on runway this week**, and
    unlike TikTok's new mystery queue, there is nothing already staged or scheduled to collide with
    — building here fills a real, empty queue rather than adding to an opaque one.
- **Branch ASIN-overlap check:** pulled all 10 open `content-factory/*` branches (09-20 → 11-22)
  and extracted every `/dp/ASIN` from each branch's own manifest — 67 ASINs total (including the
  known-degraded `B0DRHQ1FKP`). All 8 ASINs below were checked against that exclusion list: zero
  overlap.

## Sourcing
All 8 images are tracked, already-live site assets (`assets/img/products-cropped/p-<ASIN>.jpg`),
each paired with an ASIN currently live on a real `journal/`/`shop/` page (grepped directly for
`amazon.com/dp/<ASIN>` across `journal/`, `shop/`, `assets/the-edit/` before selecting — not
invented). Per SAFEGUARDS Check 10 (reuse an already-verified ASIN when Amazon can't be re-checked
live from this sandbox), all 8 are reused from existing site product cards.

**Every candidate image was opened and visually inspected before selection** (SAFEGUARDS Check 1),
not matched by filename/alt text alone. Two initial candidates (from a pool of 10 opened) were
rejected this way:
- `B0CC2VK41Z` (wood entryway wall hooks) — the tracked photo has visible background-removal
  cutout artifacts (jagged white fringe around each hook against the wall) — not publication-quality,
  same defect class already flagged in the 2026-11-22 batch for two other ASINs.
- `B0DQ81YMWG` — on-page copy calls this a "linen-beige **task chair**" (i.e. an office/desk chair,
  used in `journal/japandi-home-office/`), but the tracked photo clearly shows a wood-framed lounge
  armchair, not a task/desk chair — a genuine picture-product-class mismatch per SAFEGUARDS Check 1,
  not a borderline call. Dropped rather than reused.

## The 8 pieces

| # | ASIN | Product | Source page | Image | SAFEGUARDS 1/3/4/5/7 | Proposed (UTC) |
|---|------|---------|--------------|-------|------------------------|-----------------|
| 1 | B089N8J81K | Seagrass storage baskets, 3-tier stacked, lidded | journal/best-japandi-desk-accessories | media/ig-B089N8J81K.jpg | PASS/PASS/PASS/PASS/PASS | 2026-11-30T12:00Z |
| 2 | B0FJX3GFKL | Floating oak wall shelves (3-shelf styling) | journal/japandi-nursery | media/ig-B0FJX3GFKL.jpg | PASS/PASS/PASS/PASS/PASS | 2026-11-30T17:30Z |
| 3 | B0GZKY4124 | Tambour-front round wood side table | journal/best-japandi-sofa-coffee-table | media/ig-B0GZKY4124.jpg | PASS/PASS/PASS/PASS/PASS | 2026-12-01T12:00Z |
| 4 | B0FQ56PBRQ | Round 2-tier coffee table, 27.6", black | journal/best-japandi-sofa-coffee-table | media/ig-B0FQ56PBRQ.jpg | PASS/PASS/PASS/PASS/PASS | 2026-12-01T17:30Z |
| 5 | B0DPW6TCQF | SONGMICS wooden hangers, 30-pack | shop/storage | media/ig-B0DPW6TCQF.jpg | PASS/PASS/PASS/PASS/PASS | 2026-12-02T12:00Z |
| 6 | B0FMFG4WDD | Natural linen shower curtain, oat | journal/250-dollar-bathroom | media/ig-B0FMFG4WDD.jpg | PASS/PASS/PASS/PASS/PASS | 2026-12-02T17:30Z |
| 7 | B0F6BG7SMS | Aibiju walnut flip-top storage bench, cushioned, 2-tier | journal/storage-that-doesnt-look-like-storage | media/ig-B0F6BG7SMS.jpg | PASS/PASS/PASS/PASS/PASS | 2026-12-03T12:00Z |
| 8 | B0CFTXJVPS | Bedsure 100% cotton muslin throw, sage | journal/japandi-bedroom | media/ig-B0CFTXJVPS.jpg | PASS/PASS/PASS/PASS/PASS | 2026-12-03T17:30Z |

**Schedule logic:** Instagram's own recent cadence (confirmed via `blotato_list_posts`,
status=published, 2026-11-20→27) ran roughly 1-2 posts/day at ~12:00/17:30/00:30 UTC. These 8
continue that same 2/day rhythm starting tomorrow (2026-11-30, giving Cameron a day to review),
filling 4 days and bringing Instagram from 0 scheduled back to a healthy short-term queue. Rate
ceiling respected (2/day, well under the 5/day/platform max).

## SAFEGUARDS gate detail (all 8 pieces, 8/8 PASS)
1. **Picture-product match:** every image opened and confirmed to depict exactly the product class
   the linked ASIN sells (table above the two rejected candidates where this failed).
2. **Section/title-product match:** n/a — single-product posts, no section headers; same caption
   discipline applied (described only what the photo shows).
3. **ASIN brand bar:** cannot re-verify rating/review count/stock/Frequently-Returned live (Amazon
   unreachable from this sandbox, standing fact) — per SAFEGUARDS Check 10, reused already-verified
   ASINs, each live on a real site page already. No degraded ASIN (`B0DRHQ1FKP` or any of the
   67-ASIN cross-branch exclusion list) used.
4. **Caption-image match:** every caption below describes only what the photo actually shows,
   checked against the image directly — not copied from on-page alt text (per the 2026-11-28
   SAFEGUARDS consolidation, alt text is no longer trusted as ground truth without a direct look;
   all 8 were opened and described fresh).
5. **Image file resolution:** all 8 `final pins/batches/2026-11-29/media/ig-<ASIN>.jpg` files
   confirmed on disk, copied directly from the tracked, already-live `products-cropped/` source (no
   resizing needed — IG accepts 4:5/1:1, and all 8 source images are already one of those).
7. **FTC disclosure:** every caption carries the exact disclosure sentence already in use on every
   live affiliate Instagram post — `#ad · Affiliate links: we may earn a commission if you buy
   through them (as an Amazon Associate, Calm & Oak earns from qualifying purchases).` — copied
   verbatim from the live queue, not reworded.

## Captions (final, ready to post as-is)

**1. B089N8J81K — Seagrass storage baskets**
> Three lidded seagrass baskets, stacked largest to smallest — the kind of storage you don't have to hide.
>
> #ad · Affiliate links: we may earn a commission if you buy through them (as an Amazon Associate, Calm & Oak earns from qualifying purchases).
>
> The test for any storage piece in a Japandi room is simple: does it still look considered with the lid off a dozen times a day. Woven seagrass passes — the lid closes on its own weight, the handles are carved wood, not plastic toggles, and the weave reads as texture rather than "bin." Stack three sizes in a corner that needs a job, or use the smallest alone as a catch-all tray.
>
> Save this for the room that still has one cardboard box in it.
>
> Shop the seagrass basket set — link in bio.
>
> #japandihome #storageideas #seagrassbasket #slowliving #interiordesigntips

**2. B0FJX3GFKL — Floating oak wall shelves**
> Three oak shelves, staggered, each one holding fewer things than it could.
>
> #ad · Affiliate links: we may earn a commission if you buy through them (as an Amazon Associate, Calm & Oak earns from qualifying purchases).
>
> The styling rule that makes a shelf wall calm instead of cluttered: odd numbers, one plant per shelf, and at least a third of the surface left bare. Here it's a framed print leaning (never hung flush), one trailing pothos, a short stack of books spine-in. Floating oak shelves carry the weight without a visible bracket — the wood is the only hardware you see.
>
> Save this layout. The shelves are in the link in bio.
>
> #floatingshelves #japandi #shelfie #oakfurniture #interiordesigntips

**3. B0GZKY4124 — Tambour-front round side table**
> A round oak side table with a tambour-slat base — one candle, one plant, nothing else.
>
> #ad · Affiliate links: we may earn a commission if you buy through them (as an Amazon Associate, Calm & Oak earns from qualifying purchases).
>
> The slatted drum base is the whole point here — it reads as furniture, not just "a round top on legs," and it hides nothing because there's nothing to hide. Keep what sits on it to two objects, three at most: a lit candle, a small vase, maybe one book face-down. The moment a side table collects mail, it's stopped being furniture.
>
> Save this for the empty corner beside your reading chair.
>
> Shop the tambour side table — link in bio.
>
> #sidetable #japandihome #livingroomdecor #oakwood #slowliving

**4. B0FQ56PBRQ — Round 2-tier coffee table**
> A round coffee table in black-stained wood, with a second shelf doing the work a basket usually does.
>
> #ad · Affiliate links: we may earn a commission if you buy through them (as an Amazon Associate, Calm & Oak earns from qualifying purchases).
>
> Lower shelf, upper surface — the two-tier round table is the fix for a living room where the coffee table always ends up as the junk drawer. Top stays down to a book and a cup. Bottom holds the stack you're actually reading, kept low enough that it reads as "styled," not "stashed." 27.6 inches wide — sized for a chair and a half, not a full sectional.
>
> Save this for the small-living-room pin board.
>
> Shop the round coffee table — link in bio.
>
> #coffeetable #japandi #smallspaceliving #livingroomdecor #interiordesigntips

**5. B0DPW6TCQF — Wooden hangers, 30-pack**
> Thirty identical wooden hangers — the single cheapest closet upgrade that actually shows.
>
> #ad · Affiliate links: we may earn a commission if you buy through them (as an Amazon Associate, Calm & Oak earns from qualifying purchases).
>
> Mismatched wire and plastic hangers are the most common reason an open closet looks chaotic even when it's tidy — different heights, different colours, shoulders that slope wrong. One matched set of natural wood hangers fixes it in an afternoon, no shelving or doors required. It's the closet equivalent of matching food containers: small, cheap, disproportionately calming.
>
> Save this for the closet you keep meaning to redo.
>
> Shop the wooden hanger set — link in bio.
>
> #closetorganization #wardrobegoals #wookenhangers #japandihome #slowliving

**6. B0FMFG4WDD — Natural linen shower curtain, oat**
> Oat-coloured linen, held up to the light — not vinyl, not plastic, not "shower curtain" at all from across the room.
>
> #ad · Affiliate links: we may earn a commission if you buy through them (as an Amazon Associate, Calm & Oak earns from qualifying purchases).
>
> A plastic shower curtain is the fastest way to make an otherwise calm bathroom feel like a rental. Swap it for natural linen in a warm neutral and the whole room reads differently — it drapes instead of clinging, it has visible texture instead of a sheen, and it looks like a curtain anywhere else in the house. One swap, no other changes needed.
>
> Save this for the bathroom that's 90% there.
>
> Shop the linen shower curtain — link in bio.
>
> #bathroomdecor #linencurtain #japandibathroom #slowliving #interiordesigntips

**7. B0F6BG7SMS — Walnut flip-top storage bench**
> A walnut bench that opens — shoe rack below, everything else hidden above.
>
> #ad · Affiliate links: we may earn a commission if you buy through them (as an Amazon Associate, Calm & Oak earns from qualifying purchases).
>
> This is the entryway piece that does two jobs without looking like it's doing either. The flip-top lid hides scarves, brushes, the stuff that usually sits in a basket by the door. The open slatted rack underneath keeps shoes aired out instead of stacked in a bin. Walnut-toned, cushioned top — it reads as a bench first, storage second, which is exactly the order you want.
>
> Save this for the entryway that needs a landing spot.
>
> Shop the storage bench — link in bio.
>
> #entrywaydecor #storagebench #japandihome #hiddenstorage #interiordesigntips

**8. B0CFTXJVPS — Sage cotton muslin throw**
> A folded muslin throw in sage — soft from the first wash, not the fiftieth.
>
> #ad · Affiliate links: we may earn a commission if you buy through them (as an Amazon Associate, Calm & Oak earns from qualifying purchases).
>
> Muslin is the one textile that actually gets softer with use, and 100% cotton means it breathes instead of trapping heat the way a synthetic throw does. Sage is the easiest "quiet accent" colour in a Japandi bedroom — it doesn't compete with oak or linen, it just sits there being one muted note. Fold it at the foot of the bed exactly like this, don't drape it; folded reads intentional.
>
> Save this for the bedroom that needs one soft thing.
>
> Shop the muslin throw — link in bio.
>
> #cottonmuslin #japandibedroom #sagegreen #slowliving #bedroomdecor

## Needs-Cameron
- Review this manifest and the 8 images in `final pins/batches/2026-11-29/media/`; schedule as-is
  (the 8 proposed slots above start tomorrow, 2/day) or send back with changes.
- **New blocker, distinct from the known `database.blotato.io` upload block:** this session's own
  sandbox denied `npm install ffmpeg-static --no-save` ("Undermining Oversight" classifier reason),
  so the video pipeline (`_pin-to-reel.js` + `_add-audio-bed.js`) could not actually be exercised
  this run, even though both scripts read clean. If a future content-factory run is expected to
  produce Reels, this needs a session/environment where that install is permitted — otherwise every
  run will keep silently falling back to static images without this line, which is worth knowing
  explicitly rather than re-discovering cold.
- **TikTok's new 10-item unexplained forward queue** (first post due 2026-11-29T18:00Z, today) —
  already a named Decision Needed in today's CEO briefing; not re-raised as new here, just noted
  that this batch deliberately did not add to that channel for the reasons above.
- The 2026-11-22 Pinterest batch (10 pins, still SAFEGUARDS-clean) remains unscheduled — the
  holiday campaign queue still occupies every slot through 2026-12-25; not this batch's call to
  bump live content.
- `B0CC2VK41Z` (entryway hooks) and `B0DQ81YMWG` (mislabeled "task chair") — both rejected this run
  for image-quality/mismatch reasons above. Worth a maintainer pass on the underlying site pages
  (`journal/200-dollar-entryway-organizer/`, `journal/japandi-home-office/`) since the mismatch/
  cutout issue lives on the live site too, not just in this batch's candidate pool.
