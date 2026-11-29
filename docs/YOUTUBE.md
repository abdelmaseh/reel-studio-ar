# YouTube channel module
Vendored from Jakeschincariol/youtube-agent-skill (MIT, 11 skills, nothing publishes by itself). Files: `vendor/youtube-agent-skill/skills/yt-*`.
Channel: https://www.youtube.com/@si7a.studio (AI tools, Instinct, Reel Studio, Eshaar ads).

| Need | Skill | Feeds the studio |
|---|---|---|
| Script with a scored hook | yt-script | reel script, then a style 1-10 |
| Title + thumbnail as one pair | yt-package | thumbnail frame via StyleFrame |
| Transcript to edit list | yt-edit | Montage EDL |
| Shorts from a long video | yt-shorts | reel clips, captions via align-captions.py |
| Retention drop-offs | yt-retention | rewrite hooks |
| SEO, chapters, plan, audit, comments, viral | yt-seo, yt-chapters, yt-plan, yt-audit, yt-comment, yt-viral | channel planning |

Setup: copy `vendor/youtube-agent-skill/skills/yt-*` to `~/.claude/skills/` and fill `templates/voice.md` with the channel voice.
Flow for a Short: yt-script -> approve script -> pick a style -> render with render-reel.sh -> QA gate. Upload stays manual.
