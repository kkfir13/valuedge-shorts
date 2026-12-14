# Vendored skills (copied 2026-12-14, owner approved the install)

| Folder | Upstream | Commit | License | Used for |
|---|---|---|---|---|
| `youtube-agent-skill/` (yt-script, yt-package, yt-seo, yt-viral) | github.com/Jakeschincariol/youtube-agent-skill | a2feb21 | MIT (`youtube-agent-skill/LICENSE`) | Hook scoring (`hookscore.py`), title + thumbnail lint (`title.py`), the YouTube query test, outlier-based topic picking |
| `humanizer/` | github.com/blader/humanizer | a7d8ee0 | MIT (`humanizer/LICENSE`) | Removing AI-writing patterns from narration and metadata |
| `ai-seo/` | github.com/coreyhaines31/marketingskills (skills/ai-seo) | 64d38bd | MIT (`ai-seo/LICENSE`) | AEO: answer blocks and citable, dated claims for AI engines |

Not copied: `yt-chapters` (its script imports a module that is not in the repo; `make_explainer.py` already validates chapters)
and every other skill in those repos. Nothing here runs network calls; `quality_gate.py` imports `hookscore.py` and `title.py` only.
To update: re-copy from a newer commit, note it here, and re-run `python3 seo/quality_gate.py` on the last script.
