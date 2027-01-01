# Daily Thai explainer clips (9:16, animated in code)

Daily run:
1. In Buffer, list the channel's drafts and scheduled posts. If 3 or more drafts are waiting for approval, make nothing and say so. Otherwise take the first `todo` in `topics.json`. Target date: the day after the latest dated draft or scheduled post, and never earlier than tomorrow.
2. Check every number and claim against reliable web sources; save links in the topic's `sources`. Drop any claim that cannot be confirmed; skip the topic if its main claim fails.
3. Read `engine.js` and the closest file in `clips/`, then write `clips/NNN_slug.js`. Set `MUSIC` (pluck, dark, bub, space), `DUR` (25-35), `CUES` ([time, sound, param]) and `draw(t)`. Draw original art only: no known characters, logos or real people.
4. Style: hook on frame 0 without fade; captions of 2-3 short lines, *highlight* in asterisks; keep text at x 90-990 and key art above y 1540 (TikTok's buttons cover below); open the first second with motion; end with a question or a takeaway.
   Channel gimmick: every clip opens with "ไรอะนี่?!", spoken and on screen. The engine adds it (`intro` in `engine.js`, first 1.15 s; sound: the owner's own recording, `assets/opening_voice.wav`), so never write it in a clip. `draw(t)`, `CUES` and narration times all start after it, and `draw(0)` must already show the main picture.
5. Write the narration in `voice/NNN_slug.json`: one line per caption, numbers as Thai words, casual spoken Thai. `python3 voice.py NNN_slug` prints each line's phonemes and length: fix anything read wrongly (respell it) or marked TOO LONG. Then `python3 build.py NNN_slug --frames 0 3 6 ...` with a frame from every scene. LOOK at the sheet: overlaps, cut-off text, wrong anatomy. Fix, then `python3 build.py NNN_slug` (picture, music, effects, narration).
6. Commit the clip, its video and `topics.json` (`status`: `done`, `slug`, `caption`, `sources`). The public video URL is the raw file URL.
7. Send the raw video URL (with the commit hash in place of `master`, because the branch URL is cached) to Buffer with `upload_asset`, wait until it is `ready`, then `create_post` with `saveToDraft: true`, `mode: customScheduled`, `dueAt` 18:00 Asia/Bangkok on the target date, `schedulingType: automatic`, `metadata.tiktok.isAiGenerated: true`, video `thumbnailOffset: 2200` (the hook, not the opening word), at most 5 hashtags. ALWAYS a draft: never schedule, queue or publish; the owner approves each clip himself. Read the post back and check that `status` is `draft`.
8. Report the topic, the suggested time and the sources. If a step fails, report it and leave no draft.
Keep at least 7 `todo` topics; add new ones without repeating. Avoid politics, religion, medical advice and news.

## Owner voice (in progress)
`clone.py` works (first run 2027-01-01): one process per sentence, about 40 s each; more in one process fills the RAM. Check each take with a Thai speech recogniser. The owner approved his own voice on 2027-01-01. After cloning, `assemble.py NAME TAKES_DIR` fits the takes and corrects the tone (`tone.py`: the model adds boom at 100-200 Hz; the owner chose these settings by ear, and dislikes a boost at 1-2.5 kHz because it sounds nasal). Then `mix.py`. The reference recording is not in this public repo; until a private place for it is set up, a daily run cannot use his voice and keeps the Paradee voice, and says so.

## Setup
Needs Python 3 with `playwright`, `numpy`, `scipy`, `pythaitts` (its bundled Paradee voice, Apache-2.0, works offline); Google Chrome (or set `CHROME`); `ffmpeg`. Font: Kanit (OFL, see `fonts/LICENSE`).
Video URL: `https://raw.githubusercontent.com/inonsdn/ttclip/master/videos/NAME.mp4`
