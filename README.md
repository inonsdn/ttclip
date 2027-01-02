# Daily Thai explainer clips (9:16, animated in code)

Daily run:
   The channel posts twice a day, 11:00 and 18:00 Asia/Bangkok. The owner reviews tomorrow's two clips every night, so both must be in Buffer as drafts by 19:00 today. The task runs several times each afternoon and makes ONE clip per run.
1. In Buffer, list the drafts and scheduled posts of all three channels (TikTok, Facebook Page, YouTube). Look at tomorrow's two slots (11:00, 18:00) on TikTok. A slot is filled if a TikTok draft or scheduled post is dated there. Both filled: make nothing and say so in one line. If 6 or more TikTok drafts with a future date are waiting, also make nothing and say so. A draft still unapproved when its time has passed was REJECTED by the owner: do not count it, move it, post it again or delete it; set its topic to `rejected` in `topics.json`, never reuse that topic, and mention it in the report. Otherwise fill the earlier empty slot with the first `todo` in `topics.json` (never a `hold` topic), but avoid the same category as the clip next to it.
2. Check every number and claim against reliable web sources; save links in the topic's `sources`. Drop any claim that cannot be confirmed; skip the topic if its main claim fails.
3. Read `engine.js` and the closest file in `clips/`, then write `clips/NNN_slug.js`. Set `MUSIC` (pluck, dark, bub, space), `DUR` (25-35), `CUES` ([time, sound, param]) and `draw(t)`. Draw original art only: no known characters, logos or real people.
4. Style: hook on frame 0 without fade; captions of 2-3 short lines, *highlight* in asterisks; keep text at x 90-990 and key art above y 1540 (TikTok's buttons cover below); open the first second with motion; end with a question or a takeaway (reveal topics: never a question).
   Channel gimmick: every clip opens with "ไรอะนี่?!", spoken and on screen. The engine adds it (`intro` in `engine.js`, first 1.15 s; sound: the owner's own recording, `assets/opening_voice.wav`), so never write it in a clip. `draw(t)`, `CUES` and narration times all start after it, and `draw(0)` must already show the main picture.
5. Write the narration in `voice/NNN_slug.json`: one line per caption, numbers as Thai words, casual spoken Thai. `python3 voice.py NNN_slug` prints each line's phonemes and length: fix anything read wrongly (respell it) or marked TOO LONG. Then `python3 build.py NNN_slug --frames 0 3 6 ...` with a frame from every scene. LOOK at the sheet: overlaps, cut-off text, wrong anatomy. Fix, then `python3 build.py NNN_slug` (picture, music, effects, narration).
6. Commit the clip, its video and `topics.json` (`status`: `done`, `slug`, `caption`, `sources`). The public video URL is the raw file URL.
7. Send the raw video URL (with the commit hash in place of `master`, because the branch URL is cached) to Buffer with `upload_asset`, wait until it is `ready`, then `create_post` with `saveToDraft: true`, `mode: customScheduled`, `dueAt` the slot chosen in step 1, `schedulingType: automatic`, `metadata.tiktok.isAiGenerated: true`, video `thumbnailOffset: 2200` (the hook, not the opening word), at most 5 hashtags. ALWAYS a draft: never schedule, queue or publish; the owner approves each clip himself. Read the post back and check that `status` is `draft`.
   Then a second draft of the same asset for the Facebook Page at the same time: `metadata.facebook.type: reel`, no thumbnail setting, same caption plus the line `(ภาพและเสียงสร้างด้วย AI)` above the hashtags, because Buffer has no AI switch for Facebook. Also ALWAYS a draft.
   Then a third draft of the same asset for YouTube at the same time: `schedulingType: notification` (Buffer's Free plan rejects automatic Shorts for now; the owner finishes the post on his phone), `metadata.youtube` with `type: short`, `title` (the hook, under 90 characters, ending in `ไรอะนี่`), `categoryId: "27"` (Education), `privacy: public`, `madeForKids: false`, `isAiGenerated: true`; no thumbnail setting; the text is the rest of the caption with the hashtags. Also ALWAYS a draft.
8. Report the topic, the slot and the sources. If a step fails, report it and leave no draft.
Keep at least 14 `todo` topics; add new ones without repeating. Avoid politics, religion, medical advice and news.

## Reveal topics (`format: reveal`)
Strange but true. The owner's order is: "ไรอะนี่" -> the strange truth at once -> why. No question to the viewer, no choices, no countdown, and no closing question. While "ไรอะนี่" is said, the picture already shows the odd thing. The first narrated line states the truth in one short sentence. The rest explains why or how in 3-4 scenes and ends on the best detail. Follow `note`. Never copy a trivia game's cards or use its name.

## Affiliate topics
Topics with `product` explain how an everyday product works. Those marked `hold` wait until the owner gives a link and says go. Then: at most 1 clip in 5; the clip shows that kind of product itself (drawn generically, no brand) and claims nothing the seller's page does not support; no health claims. The caption says plainly that the link earns a commission. TikTok: set `isBrandedContent: true`; captions have no clickable links, and a product basket must be added by the owner in the app. Facebook: the link goes in the caption, or the owner puts it in a comment. Never invent or look up a link.

## Owner voice
The owner approved narration in his own cloned voice on 2027-01-01. It needs his reference recording, kept in the private repo `inonsdn/ttclip-voice` as `reference.wav` and `reference.txt`. NEVER copy it, or the takes, into this public repo. If that repo does not exist or cannot be attached, keep the Paradee narration that `build.py` makes, and say so in the report.
With it, after `build.py NAME` (picture, music, effects):
1. `bash setup_voice.sh` (once per run)
2. `voice_env/bin/python narrate.py NAME REF.wav REF.txt`, repeated until ALL DONE. Never at the same time as `build.py`: memory runs out. English names and words like ไดโนเสาร์, เหงือก, ปลาคาร์ป, เมืองไทย and อึ come out unclear: prefer other words.
3. `voice_env/bin/python assemble.py NAME takes` fits the takes and corrects the tone (`tone.py`; the owner chose it by ear: less boom at 100-200 Hz, no boost at 1-2.5 kHz because that sounds nasal).
4. `python3 mix.py NAME videos/NAME.mp4 out/new.mp4`, then move it over `videos/NAME.mp4`.

## Setup
Needs Python 3 with `playwright`, `numpy`, `scipy`, `pythaitts` (its bundled Paradee voice, Apache-2.0, works offline); Google Chrome (or set `CHROME`); `ffmpeg`. Font: Kanit (OFL, see `fonts/LICENSE`).
Video URL: `https://raw.githubusercontent.com/inonsdn/ttclip/master/videos/NAME.mp4`
