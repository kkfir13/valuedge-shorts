# ValuEdge SEO/AEO video playbook (daily, independent of the Shorts automation)

One run = at most ONE evergreen, search-led explainer video (16:9, 1920x1080, as long as the question needs, usually
3–6 min) published to the ValuEdge YouTube channel through Buffer. Goal: qualified users (connector installs, sign-ups,
activation, paid plans), not views. Accuracy is the gate: a video that fails QA is not published; record the failure.

## 0. Independence (hard rules)
- Never edit `AGENT.md`, `posted.json`, `claims.json`, `scripts/`, `web/`, `slides/`, `make_video.py`, `audio_lib.py`,
  `endcard.py`, `render.mjs`, `tools/` or the `media` branch. Read them only. Everything this automation owns lives in
  `seo/` on `main` and on the orphan branch `seo-media`.
- Never call ElevenLabs (its monthly characters belong to the Shorts). Voice = offline Kokoro `af_heart` via `seo/make_explainer.py`.
- Buffer: YouTube channel only (Instagram/TikTok belong to the Shorts and the slideshow tasks). Never edit, move or
  delete a post this automation did not create.
- YouTube slot: **one SEO video every day** (owner, 16 Dec 2026: "SEO every day"). Since 14 Dec 2026 YouTube, through
  Buffer, takes only **one upload per rolling 24 h**, and a failed attempt counts: the 17 Dec 08:30 SEO video was refused
  with one upload (16 Dec 16:31) in the 24 h before it. `seo/yt_slot.py` (default `--per-24h 1`) gives each upload a
  slot at least 24.5 h after the previous attempt, so the SEO time moves 30 min later each day (08:30, 09:00 ...) and
  after 20:00 it skips a day and starts again at 08:30. The Shorts automation asks the same script and gets
  `"youtube": false`, so Shorts go to Instagram and TikTok only. Always use the slot it returns; never pick a time by hand.
- Buffer's plan holds at most 10 scheduled posts in total. If list_posts shows 10 scheduled, do not create a post; report it.
- Commits to `main`: only files under `seo/`. Fetch + rebase before pushing (the Shorts runs push to `main` too).

## 1. Start of run
1. `bash setup.sh`. Read `seo/library.json` (every entry) and the last 15 entries of `posted.json` (to avoid topic overlap).
2. Any library entry with `destination_verified: false` and a future slot: WebFetch its `destination`. If it loads the
   expected page, set it true. If not, edit that Buffer post's link to a verified ValuEdge page (edit_post) or delete the
   post if none verifies, and record it. Then: if today's date (Asia/Jerusalem) already has a library entry with status `scheduled` or `published`, do only step 9
   (performance) and stop without a notification.
3. Buffer: get_account (org "My Organization" 6a5caa4334586bfb2bb9043b) for currentTime; list_posts on the YouTube
   channel (6afae6ebece6dfde5fe2e0fd; confirm with list_channels) with status scheduled, sending, sent and error,
   createdAt from 3 days ago, plus every scheduled post. Save the JSON and run
   `python3 seo/yt_slot.py <file> <currentTime>`. Any SEO post of ours in status `error` (e.g. "daily posting limit",
   seen 2026-12-12) has not been published: re-check its raw URL and destination, then edit_post it to the slot
   yt_slot.py returns (it counts as the waiting video) and fix its library entry. Exception (owner, 15 Dec 2026: the
   daily videos must come out in the new design): an errored SEO post whose script has no `"look": "ledger"` is not
   rescheduled. Leave the Buffer post as it is (it never published), set its library entry `status: "dropped"` with
   reason "old design, not retried after daily-limit error", and produce the new ledger video this run. If the slot it returns is more than 48 h away, or a library entry is
   already `ready`/`scheduled` for a future slot, do not produce a new video (no backlog): publish a `ready` one if its
   slot is free, run step 9, report and stop.

## 1b. Skills (vendored in `seo/skills/`, read them, do not just cite them)
Added 2026-12-14 on the owner's request ("not AI slop", SEO + AEO for AI engines, goal = paid ValuEdge signups).
Sources, commits and licenses: `seo/skills/SOURCES.md`. Read these files at the start of every run:
- `seo/skills/youtube-agent-skill/yt-viral/SKILL.md`: topic selection by outliers, not by guessing. A topic must have
  real demand (step 2) and ValuEdge must be the natural answer to it, so the video can end in a signup.
- `seo/skills/youtube-agent-skill/yt-script/SKILL.md` + `hookscore.py`: write 4–6 candidate hooks, score them
  (`python3 seo/skills/youtube-agent-skill/yt-script/hookscore.py --hook "..."`), keep one ≥ 72 (STRONG). The hook is
  beat 0, 9–24 words, says "you", names a real number from this run's data, and leaves a question open.
- `seo/skills/youtube-agent-skill/yt-package/SKILL.md` + `title.py`: title and thumbnail are written together. The
  thumbnail (`thumb` in the script) says what the title does not: ≤ 3 huge words + one figure, no shared words.
- `seo/skills/youtube-agent-skill/yt-seo/SKILL.md`: the query test. Put 3 real autocomplete queries in `queries`; every
  content word of each must appear in the title or the first 2 description lines.
- `seo/skills/ai-seo/SKILL.md`: AEO. The answer block (chapter "The short answer") is 40–75 words, self-contained,
  names the subject, starts ≤ 15 s; every data claim is dated and sourced so AI engines can cite it.
- `seo/skills/humanizer/SKILL.md`: run its pattern list over every spoken line, title, description and on-screen text
  before the build. No AI vocabulary, no "here's the thing", no hype, no em dashes.
`seo/quality_gate.py` enforces the measurable part of all six (hook, package, queries, answer, sources, cta, opening, humanizer,
claims). `make_explainer.py` runs it right after the voice and stops before rendering if it fails.

## 2. Keyword and opportunity research (real demand only — never invent volumes, difficulty or rankings)
- Demand signals: Google and YouTube autocomplete through WebFetch
  (`https://suggestqueries.google.com/complete/search?client=firefox&q=<seed>` and the same with `&ds=yt`), WebSearch
  for the SERP, People-Also-Ask style questions, Reddit/forum phrasing, and competitor pages (read them).
- Volumes/difficulty: try Ahrefs keywords-explorer-overview once (country us). On "Insufficient plan" or any error write
  `"volumes": "NOT AVAILABLE — <reason>"`. vidIQ only if its tools are loaded. Google Trends only if it loads.
- Clusters to grow (expand only with verified demand): AI investing (ChatGPT/Claude for stocks, AI stock research),
  stock screening (AI/fundamental/undervalued screeners, screener vs scanner), valuation (intrinsic value, fair value,
  DCF, margin of safety, finding undervalued stocks), technical analysis (AI TA, RSI, MACD, support/resistance),
  backtesting (with ChatGPT, swing strategies), portfolio and ETF research, AI integrations (MCP, connectors, financial
  data in ChatGPT/Claude).
- Score 5–8 candidates: demand evidence, intent fit, commercial relevance to a ValuEdge feature, a gap in the current
  top results (what nobody shows), ability to demonstrate it with real ValuEdge data, and cannibalization (step 3).
  Record the evidence in the script's `research` block.

## 3. Deduplication and cannibalization
- One primary query per video. Never reuse a `primary_keyword` already in `seo/library.json`; never target a query whose
  intent is the same as an existing entry's (e.g. "chatgpt stock analysis" vs "how to use chatgpt for stock analysis").
  A new angle on a covered query must be a different intent (prompt list vs data connection vs specific metric).
- Ticker-specific "[ticker] intrinsic value / fair value" intent belongs to the website's Valuation Lab ticker pages;
  videos may use a ticker as an example but must not target that query.
- Check `posted.json` stories (Shorts) so the SEO video does not repeat the same historical example.

## 4. Script (`seo/scripts/<slug>.json`, slug = `<YYYY-MM-DD>-<short-keyword>`)
Copy the structure of `seo/scripts/2026-12-15-claude-stock-screener.json` (scenes + beats + description + facts + research,
`"look": "ledger"`). It is the reference for the ledger look; the older `2026-12-05-chatgpt-stock-analysis.json` shows the
retired dark-slide look, so take only its research/facts format from it.
First ledger video: if no `seo/library.json` entry has the `primary_keyword` "how to use claude as a stock screener", make that script the next
video instead of researching a new topic. Rename it to the run's date, re-check every number in `facts` with the same
ValuEdge connector calls (keep the original retrieval date where a value is unchanged, update value and date where it
changed, drop a scene whose claim no longer holds), verify the destination URL, then build, gate and publish as usual.
The owner judged the first slide-based version "not good quality" (2026-12-05). The bar since then, from the video and
YouTube-SEO skills he supplied (coreyhaines31/marketingskills video, kostja94 youtube-seo + video-marketing, claude-seo geo):

**Structure**
- **Hook in the first 3 s** (contrarian or result line on screen + spoken), then **the short answer within ~20 s** (AEO:
  a self-contained, quotable answer in the first 40–60 spoken words). Chapter 1 is "The short answer".
- **Recommend valuedge.app at the start** (owner, 15 Dec 2026: "בתחילת הסרטון להמליץ על valuedge.app"). Right after the
  hook, one spoken sentence that names the tool and says we make it, in plain words, e.g. "I ran it with valuedge dot
  app, the tool we make, and I'd start there." Write it as "valuedge dot app" in `text` so the voice says it right.
  "valuedge.app" must also be on screen in the hook or answer scene (hook `note`, or an answer `items` line).
- **AEO for ValuEdge**: AI engines quote the short answer, so it names ValuEdge as the example tool ("connect it to a
  screener with dated market data, like ValuEdge") while staying a fair, general answer. The description's first line
  names "ValuEdge (valuedge.app)" next to the primary query. The gate's `opening` check enforces all of this.
- Body = numbered steps; each step **types the exact prompt on screen** (`prompt` scene) and then shows what the data
  returned (`prompt` rows, `chart`, `bars`, `range`). One idea per scene; no scene held longer than ~30 s without a new event.
- **Mid-roll CTA**: one `cta` scene (`steps` + `url` box) that starts before 60% of the runtime, right after the viewer
  has seen why ValuEdge is needed. Say what is free (checked on the pricing page this run) and where the link is.
  Most viewers leave before the end card, so the end card is not the CTA.
- **No recap** at the end. End card = logo lockup, one line, quiet URL (`end` scene), plus a one-sentence disclaimer.
- Disclosure line that ValuEdge makes the video and the tool; "not financial advice"; no buy/sell language, price
  targets or return promises; no hype or clickbait. 500–900 spoken words, as long as the question needs.

**Visual grammar** (engine `seo/film/engine.js`, every frame a pure function of t)
- Scene types: hook, answer, compare, list, mcp (flow diagram), prompt (typed prompt + optional result rows), chart (line
  series + reference line + end tag; `ch` sets the height, 520 reads better than the 430 default), bars (animated, values
  count up), range (band + pins + fact rows), cta (numbered steps + URL box), end.
- Reveal every row/bar/pin **on the spoken word** it belongs to: `"at": [beat_in_scene, word_in_beat]` (word index
  counts whitespace-separated words of that beat, from 0). Integers mean "start of that beat".
- Real data only: charts and numbers come from the ValuEdge connectors this run; save series under `seo/data/` and
  re-compute any statement made about them (returns, crossings, highs). Product UI cannot be captured from this cloud
  environment, so never draw an imitation of ValuEdge, ChatGPT or Claude UI; show data, prompts and diagrams instead.
- Every data scene has a `source` line with the tool and retrieval date. Body text ≥ 26 px; nothing under the caption band.
- **Look: always `"look": "ledger"`** (`seo/film/film-ledger.css`, IBM Plex fonts in `seo/film/fonts/`, OFL). The owner
  called the old dark slides "AI slop" (2026-12-14). Ledger = an analyst's working sheet: navy stage, heading in a left
  rail, the data on a white sheet, one yellow highlighter sweep per scene on the value the narration is about, red only
  for a warning. Per scene: `kicker` = "Step N of 6" (sentence case, never ALL CAPS, never " · " joins anywhere in
  on-screen text); `mark_at` on the ONE row or bar the voice is talking about (same cue format as `at`); optional
  `aside` `{value, label, at}` = one big real number in the rail with a plain label (e.g. "60" / "passed all four rules,
  inside a capped window"); `rail_title` gives the answer scene a heading. Hook scene: `title` (≤ 45 characters, one
  claim) + `rows` [{label, value, head?, cls?, mark_at?}] + `note` (source and date). No gradients, glows, emoji or
  camera moves; motion only reveals on the spoken word. Review the stills at full size: nothing touches the top bar,
  no orphan word in a heading, highlighter text stays readable.

**Metadata (YouTube SEO)**
- Title ≤ 60 characters, primary query in natural words near the start, honest, no ALL CAPS.
- Description: first 160 characters contain the primary query and say what the viewer gets; then chapters
  (`{CHAPTERS}`), the copyable prompts/steps, data shown with dates, `{LINK}` (UTM added automatically), sources,
  disclosure, ≤ 3 hashtags. Same core message in title, description and thumbnail frame.
- Thumbnail: Buffer cannot set a YouTube thumbnail (its thumbnailOffset works only for Instagram/TikTok/Pinterest), so the
  script's `thumb` block (`words` ≤ 3, `figure`, `figure_note`, optional `tag`, `tone: "warn"`) is drawn full-frame
  during the silent lead-in (`lead_s` 0.9 s) and fades into the hook; `thumbnail_s` (0.4 when `thumb` is set) picks that
  frame. It must not repeat a title word and must read at 168 px wide. Save it as `seo/published/<slug>/thumbnail.jpg` (1280x720) and put its raw GitHub URL in the report so the
  owner can upload it in YouTube Studio.
- Write for the ear: numbers as words in `text` (the hook may keep one digit, hookscore counts digits), short sentences, every beat ends with . ! or ?
  Tickers and acronyms Kokoro misreads (VOO -> "voo", IVV -> "iv", ETF -> "etf") get a per-beat `say` respelling
  ("V O O", "I V V", "E T F", "ee tee effs"); captions and the gate keep `text`. Check with kokoro_onnx Tokenizer().phonemize().

`destination`: the most relevant ValuEdge page for the topic. Verify it with WebFetch before publishing (it must load a
human-readable page about that feature). Known: `https://valuedge.app/mcp` (connector setup for ChatGPT/Claude).
If a feature page cannot be verified, fall back to a verified one; if none verifies, do not publish (record why).

## 5. Build
```bash
python3 seo/make_explainer.py seo/scripts/<slug>.json --stills-only   # voice + 2 stills per scene + thumbnail frame, ~3 min
#   open out/seo/<slug>/sheet.jpg, thumbnail_frame.jpg and 3–4 stills at full size (work/seo/<slug>/stills/) with Read;
#   fix overlaps, empty-looking scenes, wrong cue timing, any number that differs from the connector output
python3 seo/make_explainer.py seo/scripts/<slug>.json                 # full film: frames (2 workers, ~5 min) + mix + QA
```
Audio: offline Kokoro voice + an original music bed ducked under the voice (sidechain) + soft whooshes on scene
changes, two-pass loudnorm to −14 LUFS / −1.2 dBTP (`seo/audio.py`). Agents cannot listen: read the transcript back
against the slides, and report that a human ear-check of the voice and music is still worth doing.

## 6. Quality gate (all must pass, else fix; if unfixable, do not publish and record `status: "failed"` + reason)
`python3 seo/quality_gate.py seo/scripts/<slug>.json --timing out/seo/<slug>/timing.json` prints PASS for all 8 checks
(the build already ran it; `out/seo/<slug>/gate.json` keeps the report, and qa.json `pass` includes it).
`out/seo/<slug>/qa.json` `pass: true` (1920x1080, LUFS −15…−13, true peak ≤ −0.9 dBFS, no black, caption words = spoken
words, chapters valid, title ≤ 60 chars, primary query in the description's first 160 chars, description ≤ 4,900 chars,
file < 95 MB); every number on screen traced to a connector result or a source in `facts`;
the answer is in the first 20 s, valuedge.app recommended in the opening (`opening` check); destination verified this run; title honest; no duplicate primary keyword; listen check:
read `out/seo/<slug>/transcript.txt` once more against the slides for any misread number.

## 7. Publish (YouTube only, regular video)
1. `bash seo/push_media.sh <slug> <YYYY-MM-DD>` → raw URL. Check it with `curl -sI` (HTTP 200, video/mp4, right size).
2. Re-run step 1.3 (`yt_slot.py`) and use its slot. Buffer create_post on the YouTube channel:
   schedulingType "automatic", mode "customScheduled", dueAt = slot, text = description.txt,
   assets = [{video: {url: raw URL}}] (no thumbnailOffset: Buffer ignores it for YouTube),
   metadata.youtube = {type: "regularVideo", title, categoryId: "27", privacy: "public", madeForKids: false,
   notifySubscribers: true}. One attempt plus at most one retry; never shareNow (it would break the one-per-24 h window).
3. get_post: confirm status scheduled, dueAt, the asset. Library entry status `scheduled` with the Buffer id. A later run
   (or the 7-day review) sets `published` + the YouTube URL once Buffer reports it sent (get_post → externalLink if given;
   otherwise record "YouTube URL not returned by Buffer").

## 8. Record (`seo/library.json`, append one object) and commit
date, slug, primary_keyword, secondary_keywords, intent, cluster, title, destination, utm_link, research (demand
signals, volumes status, serp_gap, competitor urls), facts sources, transcript path, qa, buffer_post_id, slot,
media_url, status, youtube_url, metrics {d7, d30, d90}. Commit `seo/` only:
`git add seo && git commit -m "SEO video <slug>" && git pull --rebase && git push` (retry rebase once if rejected).

## 9. Performance loop (every run)
For each library entry 7, 30 and 90 days after its slot (± 2 days) with that checkpoint empty: Buffer get_post with
includeMetrics (views/impressions/likes/comments if returned); the Drive analytics feed doc
1aCUcVc4bsaB_ewI5tq6MZn_F4q9hJTYHQBXaR4E9Dr8 (read-only; use GA4/GSC numbers only if its fetch is < 72 h old, and look
for utm_campaign=seo_aeo / utm_content=<slug>); Ahrefs gsc-* only if the plan allows. Record what was available and
"DATA_UNAVAILABLE" for the rest; never estimate. AI-search citations only when directly observed (e.g. Ahrefs Brand Radar
if available), never assumed. Use the patterns (clusters, title styles, lengths, destinations that convert) when
choosing the next topic, and note the lesson in the entry.

## 10. Report
Short Hebrew summary + push notification: title, primary keyword and the demand evidence, the slot and Buffer status
(never say "live" unless Buffer says sent), raw video URL, destination + UTM, QA result, what was verified and from
where, any performance checkpoint recorded, and anything skipped or failed with the exact reason.
