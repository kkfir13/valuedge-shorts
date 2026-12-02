# ValuEdge Shorts — daily agent playbook

Every 8 hours one run of the scheduled task turns ONE story into ONE vertical cartoon video (1080x1920, full resolution,
45–55 s, the quality bar of the reference shorts "The Janitor Nobody Noticed" and "Paid in Spice" (2026-11-16-5 — the
owner's approved model for the upgraded engine: its own world for the story, period costumes, a fresh opening, a
physical payoff on the last word)) and schedules it through
Buffer to the ValuEdge Instagram (Reels), YouTube (Shorts) and TikTok accounts.
Publishing is fully automatic, so **accuracy is the gate**: a video that is not verified does not get made.

## 0. Queue mode (owner, 2026-11-18: "keep a spare in Buffer, schedule ahead")
The scheduled task fires every 4 hours, and runs can also be started by hand. A run does NOT serve one fixed slot:
- **Stop early if the queue is full.** Count the ValuEdge videos already waiting in Buffer (status `scheduled`, the three
  channels; one video = one dueAt) plus the runs in progress in `claims.json` (claims younger than 4 h). If that is 3 or
  more, stop (Buffer's free plan holds at most 10 scheduled posts = 3 videos).
- **Claim the story.** Right after choosing a story (before voice or film), append `{"started": <ISO time>, "slug":
  <slug>, "story": <one line>, "theme": <short>}` to `claims.json`, commit and push to `main` (fetch + rebase if rejected).
  Then read `claims.json` again: if another claim younger than 4 h has the same story or theme and an earlier `started`,
  drop yours and pick another story. Never choose a story claimed in the last 24 h or listed in `posted.json`.
- **Slug** = `<YYYY-MM-DD>-<HHMM>` of the run's start time (Asia/Jerusalem), not of the slot.
- **YouTube takes at most 2 videos a day** (Buffer returns "daily posting limit for this channel has been reached" on
  the third, and the YouTube post is lost). YouTube posts go only into the 08:30 and 16:30 slots; a video whose slot is
  00:30 goes to Instagram and TikTok only (record `"youtube": "skipped (00:30 slot)"`). Never move a YouTube post to
  another day to catch up, and never retry a YouTube post that failed with the daily-limit error.
- **Pick the slot when publishing**, not at the start: the earliest of 08:30 / 16:30 / 00:30 Asia/Jerusalem that is at
  least 25 minutes away and has no ValuEdge post (scheduled, sending or sent) on any of the three channels. Days ahead is fine.
- In the same commit that appends to `posted.json`, remove your claim from `claims.json`. A failed run removes its claim
  too (or leaves it to expire after 4 h).

## 1. Content rules (hard)
- Audience: active long-term investors. **Every story is about the stock market and investing — not a general-interest
  story with a finance moral bolted on** (owner, 2026-11-17: "as close as possible to capital markets, long-term
  investing and value investing"). The main characters are investors, companies, shareholders, markets, crashes,
  bubbles, exchanges, dividends, prices and valuations. Good territory: value investing (margin of safety, buying below
  intrinsic value, Mr. Market, cigar butts vs. quality compounders) and its historical masters (deceased only); famous
  long holds and what they turned into; crashes and bubbles and who kept their head (1720 South Sea, 1929, 1987,
  dot-com, 2008); stock-market history (first shares, first exchanges, first dividends, index funds); compounding and
  reinvested dividends with real numbers; behavioural mistakes measured in real studies on investors (selling winners
  early, panic selling, overtrading, recency bias); market myths tested against data; how a valuation metric was born
  and what it tells you. A psychology or non-finance story is allowed only when the narration itself is about investors
  or markets (e.g. a study run on real brokerage accounts) — never stories like "rat bounties" or "marshmallows" where
  investing is only the metaphor. Tone: warm, witty, a twist at the end.
- **Research deep, not wide-and-thin.** Read the actual pages (not just search snippets) of at least three independent
  sources per story, at least one of them primary or institutional (archives, official records, museums, academic papers,
  the institution's own history page, newspapers of the time). Every name, number, date and place in the narration must
  be confirmed by two of them; record it in the script's `facts` list. A figure only one source gives stays out of the
  narration. Look for the specific, surprising, physical detail (what they wore, ate, carried, said) — that is what makes
  a scene; the generic summary everyone repeats is not enough.
  If sources disagree, use the safest documented version or drop the story. Legends/parables are allowed only when the
  script itself frames them as a legend ("Legend says…", "An old parable…").
- No stock picks, price targets, "buy/sell" language, return promises, or advice to any individual. No crypto hype.
- No real living people as characters (deceased historical figures are fine, treated respectfully). No brands as jokes,
  no politics, nothing graphic. No real company logos in captions or visuals.
- Never repeat a story listed in `posted.json`. Vary eras and themes across the three daily videos.
- **No template videos.** Each story gets its own worlds, built for it in its film module (section 3): the places where it
  really happened, period costumes, a cast dressed for the part, props and signs from the story, and a metaphor set for the
  mechanism. Compare against the last entries in `posted.json` (`sets`, `shots`) and never reuse a recent set idea or opening.
- **Post caption** (150–300 characters before the fixed lines): line 1 is the plain search phrase with the key number
  ("The 2010 Flash Crash: how a $40 stock traded for one penny"); line 2 one or two sentences of story or fine print;
  then the send prompt ("Send this to the friend who says this time is different."); then 3–4 specific hashtags
  (topic words people search, e.g. #stockmarkethistory #valueinvesting — never #fyp, #viral or #foryou); then the
  follow line in your own words (e.g. `Follow for a true market story every day.`); it ends with:
  `Not financial advice. Stories for long-term investors. valuedge.app`. The `yt_title` also carries the search phrase.

## 1a. Reach rules (owner 2026-12-02: "stuck around 2,000 views, I want us to go viral") — read before every story
Our own numbers (Buffer, 2026-11-25 → 12-02, ~56 s videos): Instagram 200–2,800 views, average watch 18–35 s; TikTok
~100–500 views, average watch 7–14 s (most viewers leave in the first seconds, so TikTok never widens the test);
YouTube 0–7 views; shares and comments almost zero everywhere. The Instagram winners (2,000–2,800 views and the longest
watch) opened on a concrete money outcome or a myth about the viewer's own investing: "a $40 stock traded for one penny",
"buy Japanese stocks at the end of 1989 and…", "pros vs. darts for 14 years", "Ford couldn't pay the Dodge brothers".
The flops (170–300 views) opened on obscure history with a date: a 1648 water board, Bangladesh butter, 1637 tulips,
1907 call money, the late-nineties ".com" paint can. Studied sources: ootto-ai/claude-virality-skill (262 posts, 3.5M
views), vyralcontent/content-skills (Reels, TikTok, Shorts signals), Ava Yuergens' outlier method. Rules:
1. **Shorter: 30–40 s** (was 48–60). Average watch is ~25 s on Instagram and ~10 s on TikTok, so a 56 s video is watched
   less than half; at 35 s the same viewers finish it, loop it, and the platforms push it further.
2. **The first 3 seconds decide everything.** Frame 0 already moves and shows something an investor recognises at a
   glance (a price, a chart, a stock certificate, money, a ticker, a famous market scene), never an abstract or
   unrelated picture; the biggest element fills ≥ 40 % of the frame; something extraordinary happens before 3 s (a
   price crashes, a number races and locks, a certificate burns, a chart snaps). The first spoken word is within 0.5 s
   and is the subject or the number ("A forty-dollar stock…", "Your savings…", "Ten thousand dollars…"), **never a date
   or "In nineteen…"** — the date goes in the second beat.
3. **The topic must be legible on mute:** every script has `hook_text` (section 2), the on-screen headline that
   make_video pops in word by word over the first 2.8 s.
4. **Pick stories with a money outcome the viewer can feel** (what happened to the price, the savings, the fortune)
   and, preferably, a name or event investors already know (1929, the Flash Crash, Japan 1989, Graham, Munger, Ford,
   the dot-com bubble, dividends that compounded). Obscure history is fine only if the hook is a money shock.
5. **Rotate the hook angle** (record `hook_angle` in `posted.json`; never the same as either of the last two):
   `result-first` (open on the outcome, then how) · `myth` (a belief investors hold, broken) · `you-pain` (the
   viewer's own mistake: "You sold too early. So did…") · `something-breaks` (the market literally breaks on screen) ·
   `number-race` (a number races and locks: "$1,000 became…").
6. **Earn sends, not likes.** A DM share weighs several times a like on Instagram and drives reach on all three. The
   spoken ending is a **named-persona send prompt** (section 2), the caption repeats it, and the follow card stays.
7. **Captions are search.** First caption line = the plain keyword phrase someone would type (section 2).
8. **Learn from our own numbers every run** (section 5, step 0): record each post's stats in `posted.json` and copy
   what the top three share; avoid what the bottom three share.

## 1b. What a 10-million-view short does (studied 2026-11-16: "Why the Second Draw Always Wins", 56 s, same art style)
Measured, not guessed: 219 words in 56 s (3.9 words/s); a new picture every ~2 s; one-word captions; hook action on frame 0.
Use these principles (never copy its story or shots):
1. **Hook = a rule that sounds wrong, plus motion on frame 0.** "The fastest gun in the West had one rule: never draw first."
   The first four seconds are one continuous camera move following an object (a bullet) to the hero. No static open.
2. **Put the viewer inside the story — second person.** "Imagine you're standing in the street at noon…", "you grab for
   your gun…", "you're face down in the dirt". The viewer is the one who makes the mistake; the lesson lands on them.
3. **A named, nicknamed everyman** ("Slow Eddie") and **one exaggeration joke** ("He'd lose a race to the saloon against a
   guy carrying two beers"). Slapstick payoffs for the loser, funny faces.
4. **Ask the mystery out loud at ~15 s** ("How is that possible?"), then escalate before answering ("men ride in from three
   states away… every one goes down the same way") and drop one clue ("Eddie never looks at your face").
5. **Pivot with "You see," into an everyday analogy the viewer has lived** (a phone sliding off a table — you caught it
   before you decided to), staged in-world, then the mechanism shown as a creative metaphor (the brain as a telegraph office).
6. **One coherent world, many corners of it** (street, saloon, photographer's shop, telegraph office), varied angles and
   lighting (night blue for the explanation) — not unrelated sets glued together.
7. **End on the mechanism, abruptly — no moral, no summary.** The last line is the punch; the investing lesson is implied
   for the viewer to connect (it makes them replay and comment). Never end on a lecture.
8. **(Superseded by 1a for our account.)** The reference could open on a universal hook; our data says our hooks must
   make the money / stock-market topic obvious in the first second, with the human behaviour as the twist.
9. **Captions one or two words at a time**, at ~70 % height; cuts on words, whips, dissolves and push-throughs instead
   of white flashes (a flash only for a true time jump). Section 3a has the frame-by-frame measurements.

## 2. Script format (`scripts/<slug>.json`) — film mode (engine v2, the default since 2026-11-17)
The narration lives in the script; the pictures live in a **film module** you write for this one video at
`web/films/<slug>.js`. Nothing is a template: every video builds its own sets, cast and shots.
```json
{
  "slug": "2026-11-18-0830",
  "title": "The Marshmallow Test Was Never About Willpower",
  "film": true,
  "seed": 2,
  "hook_text": "A *$40 stock* sold for *one penny*",
  "hook_angle": "result-first",
    "beats": [
    {"text": "Scientists once thought one marshmallow could predict a child's future."},
    {"text": "Same test. Same marshmallow. Four times the patience.", "twist": true},
    {"text": "And nobody waits for a promise they don't believe.", "finale": true},
    {"text": "Send this to the friend who says this time is different.", "cta": true}
  ],
  "facts": [{"claim": "...", "sources": ["url", "url"]}],
  "caption": "search line + 1–2 story lines + send prompt + 3–5 hashtags + follow line + the disclaimer line",
  "yt_title": "Max 90 chars, curiosity-driven, honest",
  "sources": ["https://…", "https://…"]
}
```
- Beats are sentences (or two short ones), 8–11 of them, **70–88 spoken words of story** plus the ending line → 30–40 s
  with the Jackson voice (section 4). Every word must earn its place: short, concrete, spoken sentences. Cut the
  setting to one line; one escalation, not three.
- **`hook_text`** (required): the on-screen headline for the first 2.8 s, 3–7 words, written as a headline (not the
  spoken sentence), with the money or market keyword and the number in it; wrap the one or two words to highlight in
  stars: `"A *$40 stock* sold for *one penny*"`, `"*$10,000* in 1989. *Still down.*"`, `"Pros lost to *darts*"`.
  Its first two words appear on frame 0, so they must already be strong. `hook_angle` names the angle (section 1a, 5).
- `twist: true` stops the music on that beat (put it on the line before the payoff). `finale: true` on the last beat adds the
  closing chord on its last word. No shot fields in the script — staging is all in the film module.
- **The ending (owner 2026-11-29: followers; 2026-12-02: reach).** After the punch line (`finale`), one more beat with
  `"cta": true`, 6–11 words, spoken by the same voice in the same take: a **send prompt to one recognisable person**,
  tied to this story's lesson — "Send this to the friend who says this time is different." / "Send this to whoever
  sold their winners too early." / "Send this to the friend who checks their portfolio every hour." / "Send this to
  the one who thinks dividends are boring." Never generic ("share with a friend"), never a summary or moral, never the
  same persona as the last three `posted.json` entries (`cta`). The follow card (below) still asks for the follow
  visually, and the caption carries the follow line.
  make_video does the rest automatically: it opens a ~0.5 s silence between the punch and the follow line so the punch
  lands, and overlays the follow card (endcard.py: the ValuEdge chip pops in, a cartoon glove taps "+ Follow", it flips to
  "Following ✓", with a pop and a ding). The card covers 24–42 % of the frame height.
- Write it with the cartoon-audio-short skill's Stage 2 and Stage 3 rules (invoke `anthropic-skills:cartoon-audio-short`
  when available; its Stage 4 build kit is replaced by this repo). Formula: (1) Hook — sentence 1, the absurd/wrong-sounding
  fact, no setup; (2) Setting — when, where, who, one concrete detail; (3) Escalation — each beat bigger, one exaggeration
  joke; (4) Mystery question out loud ~15 s; (5) Pivot — "You see," + an everyday analogy; (6) the mechanism as a picture;
  (7) Twist / payoff — the last words. Second person ("Imagine you're…"). End on the mechanism, never on a lecture.
- **Write for the ear.** Every sentence has a verb; lists go inside one sentence; numbers as words; contractions; vary
  sentence length; no parentheses, symbols or abbreviations. Read it aloud in your head.
- Before writing, draft 10 candidate ideas (different eras and themes), score them on surprise, a physical cause-and-effect
  you can show, the twist and how *new* its worlds are compared to the last three videos; write the hook three ways.

## 3. The film module (`web/films/<slug>.js`) — how the reference short is built, and how to build ours
### 3a. What the 10M-view reference does, measured frame by frame (copy the craft, never the story)
- **A new picture every 1.5–2.5 s**: ~25–30 shots in 50 s, almost never a static frame (only ~5 s of 56 are still).
  Several shots per sentence: wide → insert → reaction → metaphor. Long sentences get 2–3 shots cut on spoken words.
- **Frame 0 is already action** (a gun barrel fires at 0.7 s and the camera follows the bullet). Never open on a still.
- **Transitions are motion, not effects**: mostly hard cuts on a spoken word; ~0.2 s dissolves between corners of the
  same place; whip pans with motion blur to jump between places; a push *through* an object (into an eye → inside the head);
  the camera following a moving object across a cut. One white flash at most (a real time jump).
- **One world, many corners, ~5–8 sets**: street day + sunset, saloon table, photo studio, night bank, and a
  creative metaphor set (the brain as a telegraph room). Lighting changes with the mood (night blue for the explanation).
- **Named characters with faces doing things**: a nickname everyman, dialogue in speech bubbles ("After you."), slapstick
  payoffs (falling flat), effects that sell emotion (fire aura, sparks, sweat, impact bursts).
- **Captions**: 1–2 words at a time, white bold rounded sans, thin dark outline + soft shadow, ~1/3 of the frame wide,
  centred at ~70 % height, no animation, always on screen. make_video.py does this automatically.

### 3b. Creativity rules (hard)
- **Every video gets worlds it has never had.** Before staging, read the `sets` and `shots` of the last five entries in
  `posted.json`; do not reuse a set *idea* (e.g. "western street", "nursery playroom", "trading floor", "pink candy stage")
  from the last three videos, and never the same opening image. Build the places where the story really happened, with
  props and signs from the story, plus one metaphor set that shows the mechanism (inside a head, a machine, a scale, a
  giant object on a stage, a map, a time tunnel…). Vary light per corner (`desert`, `golden`, `sunset`, `night`, `neon`,
  `storm`, `cold`, `interior`, `lamp`, `office`, `mind`, `dream`, `danger`, `K.backdrop(colour)`).
- **The hook shot(s), 0–3 s:** frame 0 already in motion on the money / market object (section 1a rule 2), something
  extraordinary before 3 s, characters and faces framed below 45 % of the height — the band 17–43 % from the top holds
  the `hook_text` headline until 2.9 s.
- 3–5 sets per video, 15–22 shots, average shot 1.5–2.2 s, no shot longer than 3.5 s; at least 3 whips/dissolves, one
  push-through (`zoom`) into the metaphor set, and a physical payoff (impact/chomp/crash/door slam) on the punch line's
  last word.
- **The follow shot (the `cta` beat, `T` marks it `cta: true`; it runs to the last frame):** cut on the first word of the
  ending line to one calm shot in the story's own world — the everyman (or the story's hero object) faces the camera with a pleased face and
  points up at the card (`prop: "up"`), framed in the lower half of the picture. Keep the band 24–42 % from the top clear
  of faces and text (the card sits there), no pops or speech bubbles in this shot, and no new set.
- A named everyman (in dialogue or visibly, never a living real person), 1–3 speech bubbles max 5 words each, and facial
  expressions that change with the story. No living people, no logos, no politics, nothing graphic or violent.

### 3c. API
```js
export default (K, T) => {           // K = kit, T = narration timing (frames at 30 fps)
  const { CAM, E } = K; const H = {}; // H: handles you fill in the sets and animate in the shots
  return {
    cast: { eddie: { jacket: "#8a3b2a", pants: "#3b3f52", boots: "#3a2418", hat: "cowboy", skin: "#f5c9a0", moustache: "#5a3a24" } },
    sets: { saloon: (B) => { B.set.room({ style: "saloon", w: 12, d: 9 }); H.clock = B.prop.clock({ x: 3, y: 3, z: -4.4 }); } },
    shots: [ { set: "saloon", beat: 0, light: "interior", trans: "cut", cam: CAM.fit([0, 1.2, 0], { w: 2, a0: -20, a1: 10 }),
               act: (S, u, f) => { S.actor("eddie", { x: 0, z: 0, expr: "stern" }); H.clock.time(10 + u); } } ],
  };
};
```
**Timing (T)**: `T.beat(i)` → `{a, b, s, e}` frames; `T.at(i, k)` frame at fraction k of beat i; `T.word(i, "word", n)` frame
the n-th match of that word is spoken in beat i (copy the word with its punctuation, e.g. `"two."`); `T.sec(s)`.
**Shot**: `{ set, beat | word:[i,"w",n] (+ lead frames, default 2) | t | f, light, cam, act, trans, dir, steady, coc, focus }`.
Shots are sorted by start; each runs until the next starts. `trans` = how the shot *arrives*: `cut` (default) |
`dissolve` | `whip` (`dir` ±1) | `zoom` (push-through) | `flash` (time jump) | `smash` (cut + shake + light flash) | `dip`.
`light` = name | `K.light(name, overrides)` | `K.backdrop("#hex")` | function `(u) => K.mixLight(a, b, k)`.
Handheld drift is added unless `steady: true`. `coc` = depth-of-field strength (7 default, 10–12 for inserts).
**Cameras** (`u` = 0..1 through the shot): `CAM.fit(center, {w | h, a0, a1, elev | e0,e1, push, dy, fov, roll})` frames a
width/height in the narrow 9:16 frame (best default); `CAM.move(a, b, ease)`, `CAM.keys([[u, {p,t,fov}], …])`,
`CAM.orbit(t, r, h, a0, a1, fov)`, `CAM.crane(t, r, h0, h1, ang)`, `CAM.follow((u) => [x,y,z], off, look, fov)`,
`CAM.still(p, t, fov, creep)`, or any function `(u, lf, f) => ({p, t, fov, roll})`.
The frame is narrow: at fov 40 the visible width is only ~0.36 × distance. Kids' heads are at ~1.05 m, adults' at ~1.5 m.
**Act** `(S, u, f, lf)` — runs every frame; everything must be a pure function of `f` (props reset to their built state each
frame before `act`). `S.actor(castId, {x, y, z, expr, prop, mode, phase, look, wave, tilt, headTilt, scale, side, flip, key})`
(`key` for a second copy of the same character); `S.fx(kind, {x,y,z,w,h,t,text,col,dir,tail})`;
`S.pop(kind, f0, dur, {…, hold, rise, spin, pop:false, sfx})` timed effect that pops in/out **and gets its sound effect
automatically**; `S.say(text, f0, dur, {x,y,z,w,h,tail:"right"})` speech bubble; `S.kick(f0, amp)` camera shake + thump;
`S.sfx(kind, f0)`; `S.light(...)`, `S.lightMix(a, b, k)`, `S.focus(m)`, `S.coc(v)`, `S.flash(k)`, `S.fade(k)`, `S.snow(v)`.
**Characters**: expressions `neutral stern grin laugh whistle nervous shock relief relief_open dazed pained smile smile_closed
lick`; poses (`prop`) `point up hold shrug fists chin paper wave(0..1 via wave:) icecream ["broom",k] ["shovel",k]`;
`mode` `stand stroll march sit fall` (+ `phase` = f*0.04–0.06 to walk); `side: true` profile view (`mode` march/push/swing,
`flip: true` faces left); outfits `{jacket, pants, boots, skin, hat, hair, cap(colour), capColor, pom, dress, moustache,
buttons, pins, patch, build: adult|stout|kid}`; hats `hair cap beanie cowboy hardhat tophat bowler tricorn wig bonnet shako`.
**Effects (fx kinds)**: `impact`(text) `word`(text, col) `bubble`(text) `label`(text, bg, col) `sparks` `stars` `burst`
`confetti` `coin` `dollar` `bill` `arrow`(dir up|down) `question` `exclaim` `bulb` `sweat` `smoke` `puff` `speed` `zap`
`heart` `card`(text "A♠") `ring` `glow` `aura` `tape` `page` `paper` `zz`.
**Sets (`B.set.*`)**: `street({style: western|brick|shop|victorian|village|adobe|modern or a list, signs:[…], ground, lit, seed})`
(road along z, facades both sides); `room({style: saloon|office|bank|home|modern|mind|library|vault|studio|kitchen|factory|cabin,
w, d, h, wall, floor, windows:[x…], door, ceiling})` (back wall at z=-d/2, open to +z); `landscape({kind: meadow|desert|snow|
farm|beach|forest|moon, road, hills, seed})`; `city({seed, lit})` (towers round a plaza); `stage({floor, back})` (abstract
void + backdrop — pair with `K.backdrop`); `mind({left, right, eye})` (control room inside a head; returns `levers`);
`harbor({crates})`; `B.facade({style, w, x, z, ry, sign})` for one building.
**Props (`B.prop.*`, all take {x, y, z, ry, s} and return an animatable group)**: table roundTable chair stool desk counter
shelf lamp(kind desk|floor|hang — real light) crate(label) barrel safe(.door) vaultDoor(.door .wheel) coin coinStack(.coins)
goldBars cash moneyBag screen(.draw({curve, t, label, down, ticker})) clock(.time(h)) hourglass(.level(k)) scale(.tilt(a))
piggy plant tree(kind oak|pine|palm|cactus|bare) rock bush fence lampPost bench car(.wheels) sign(text, post) poster rug
telegraph(.key) phone newspaper globe(.sph) arrow(dir) pedestal bars3d(vals, .grow(k)) chips bottle door(.leaf)
swingDoors(.leaves) window cloud3d mountain mesa ship dock bulbSign. Primitives for anything else: `B.box(w,h,d,mat,x,y,z,{ry,in})`,
`B.cyl`, `B.ball`, `B.cone`, `B.plate(w,h,tex,x,y,z)`, `B.grp(x,y,z,ry,s)`, `B.dyn(obj)` (make it animatable),
`B.lamp(x,y,z,col,int)`; materials are `"#hex"` or textures `"brick:#a5503a"`, `"floor:#9a6b42"`, `"wallpaper:#3f6a5a"`,
`"marble"`, `"tiles:#a:#b"`, `"carpet:#c"`, `"westwood:#c"`, `"panel:#c"`, `"glass:#c:lit"`, `"sand"`, `"grass"`, `"snow"`,
`"dirt"`, `"asphalt"`, `"cobble"`, `"concrete:#c"`, `"plaster:#c"`, `"planks:#c"`, `"metal:#c"`, `"books"`, `"water"`,
`"stripes:#a:#b"`, `"leaves:#c"`.
The worked example is `web/films/2026-11-17-film1.js` (marshmallow test: playroom, candy stage, school, mind room,
bar-chart stage; 26 shots). Read it before writing a new film, then build different worlds.

## 4. Build a video
```bash
bash setup.sh                                                                 # once per session
python3 make_video.py scripts/<slug>.json --tts kokoro --stills-only --scale 0.5   # 1st time (no film module yet): voice + word frames only
#   … write web/films/<slug>.js …
python3 make_video.py scripts/<slug>.json --tts kokoro --stills-only --scale 0.5   # ~5 min: one still per shot → out/<slug>_sheet.jpg
python3 make_video.py scripts/<slug>.json --tts kokoro                        # full 1080x1920, ~2 h on 2 cores
```
- The first run speaks the narration (Kokoro am_fenrir; reused on reruns from work/<slug>/), writes
  `web/films/<slug>.timing.json` and prints every beat with the frame of each word — time your cuts and pops to those
  words (or use `T.word` in the module). Then **look at the sheet** (Read tool): every face visible and not cut by the frame
  edge, props not covering faces, text readable, each shot matches its line, no empty or black frames. Fix and re-run
  `--stills-only` (it only re-renders the stills) until it is right; also render a few in-between frames of transitions
  with `FILM=films/<slug>.js TIMING=films/<slug>.timing.json SCALE=0.5 node render.mjs /tmp/chk "120,124,128"` if unsure.
- The full build renders in the background (run it with nohup, poll the log). Sound effects come automatically from
  pops, kicks and transitions; music sits 16 dB under the voice (owner's choice), SFX 6 dB under; burned-in captions +
  valuedge.app mark. QA in out/<slug>.json: `cta` is the send line and `hook_text` is set (not null), duration 30–42 s, freezes and black empty, LUFS ≈ −14, `avg_shot_s` ≤ 2.3.
- **Voice — ElevenLabs "Jackson" on the eleven_v4 model (owner's choice 2026-11-17: the most human-sounding of the
  tested voices; paid Starter plan), Kokoro only as the fallback:**
  1. ElevenLabs connector `account_get_usage`: if `character_limit − character_count` is below the narration length + 300,
     skip to step 4.
  2. `creative_generate_speech` once: `prompt` = all beat texts joined with single spaces, exactly as in the script;
     `voice_id` `ZthjuvLPty3kTMaNKVKb` (Jackson), `model_id` `eleven_v4`, `generations_count` 1. Never call it a second
     time for the same text (every call is charged). Poll `creative_get_flow_run_status` (flow_id + session_ids) until
     completed and take `media[0].url`.
  3. `curl -sSfL -o work/<slug>/eleven.mp3 "<url>"` (quote the URL; retry the download, not the generation).
  3b. **Exact word timing (captions in sync):** `creative_transcribe_audio` with `model_id` `eleven_scribe_v1`, the SAME
     `flow_id` and `connect_from: [<the speech node_id>]` (costs 0 credits); poll `creative_get_flow_run_status` until
     completed, then `curl -sSfL -o work/<slug>/words.json "<transcripts[0].words_download_url>"`. Add
     `"tempo": 1.05, "voice_label": "eleven:jackson-v4"` to the script and run every make_video command with
     `--voice work/<slug>/eleven.mp3 --words work/<slug>/words.json` instead of `--tts kokoro`. make_video prints
     "transcript matched N/N words" — it must match at least 95 %; without `--words` it falls back to guessing word times
     from pauses (that guess was up to 2 s off and made captions, cuts and pops drift — never ship that). Jackson reads at ≈2.4 words/s, so the script is
     70–88 words of story plus the ending line and lands at 30–40 s. **Naturalness beats speed**: never set tempo above 1.08 (heavier time-stretching
     is what made the earlier Roger videos sound synthetic); if the narration is too long, cut words instead.
  4. Fallback when the plan is out of characters, the generation fails, or the download is refused: `--tts kokoro`
     (`am_fenrir`), and say which voice was used and why in the run's report.
- Legacy mode (a script without `"film"` uses the old snowy-town shot catalog in web/board.js) is kept only as a fallback.

## 5. Publish
0. **Check the previous run first.** Read the Buffer posts of the last entry in `posted.json` (get_post per channel).
   If one is in status `error` (Instagram sometimes rejects a reel at send time even when the file is fine), create that
   channel's post again once with the same text, asset and metadata, `customScheduled` 10 minutes from now, write the new
   id into that entry, and mention it in the report. Never retry a channel twice, and never touch posts that were sent.
   **Then record the numbers** (section 1a rule 8): one `list_posts` call (status sent, the three channel ids,
   `includeMetrics: true`, `first: 40`, sorted by dueAt desc); for every `posted.json` entry whose posts are 2–14 days
   old, write `stats` = {"ig_views", "ig_avg_watch_s", "ig_shares", "ig_saves", "tt_views", "tt_avg_watch_s", "yt_views",
   "updated"} (match by the Buffer post ids). Rank the entries that have stats by `ig_views`; before choosing the
   story, write two lines for yourself — what the top three share (topic, hook angle, first words, hook_text) and what
   the bottom three share — and let them steer this run's choice. Commit the stats with this run's other changes.
1. Copy the three MP4s to the `media` branch (orphan branch holding only yesterday's and today's dated folders plus
   everything under `media/keep/` and `media/test/` — those are never deleted; one fresh commit, force-pushed) under
   `media/<YYYY-MM-DD>/<slug>.mp4`. Public URL: `https://raw.githubusercontent.com/kkfir13/valuedge-shorts/media/media/<YYYY-MM-DD>/<slug>.mp4`.
   Check each URL returns HTTP 200 and the right byte size before posting.
2. Buffer (organization "My Organization"): for each video create one Instagram post (`metadata.instagram.type:"reel"`,
   `shouldShareToFeed:true`) and one YouTube post (`metadata.youtube.title`, `categoryId:"27"`, `privacy:"public"`,
   `madeForKids:false`) and one TikTok post (`metadata.tiktok.title` = yt_title), `mode:"customScheduled"`, `schedulingType:"automatic"`, `dueAt` at 08:30, 16:30 and 00:30
   (next day) Asia/Jerusalem (UTC+02:00 in winter, +03:00 in summer — take the offset from Buffer get_account).
   Buffer's plan allows 10 scheduled posts at once; never exceed it.
   Buffer also allows at most 2 YouTube posts per calendar day (Asia/Jerusalem): when picking the slot, skip a slot whose day
   already has 2 YouTube posts (scheduled or sent); if YouTube still rejects it, retry YouTube alone once at the next free slot.
3. Append the story to `posted.json` (date, slug, title, sources, Buffer post ids, `sets` = the set ideas you built (short
   descriptions such as "nursery playroom", "pink candy stage", "mind control room"), `shots` and `avg_shot_s` from
   out/<slug>.json, narrator, `cta` = the ending line, `hook_text`, `hook_angle`, `duration`) and commit the script, `web/films/<slug>.js`, its timing JSON and posted.json to `main`.
