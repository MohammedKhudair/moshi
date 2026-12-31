# Moshi’s voice

Moshi speaks Arabic and English with Salama – Saudi Character. Read the approved ID from the `moshi` entry in `dist/tales/audio/cast.json`. The reference is the third audition in Moshi ABC and the greeting in Unit 1 Lesson 1. The original recordings used Eleven v4. Keep that model and voice for future recordings unless the owner changes the selection. Reuse existing recordings for repeated phrases.

The sound activity in Unit 1 Lesson 1 uses Salama’s original v4 “حان دورك” and “أحسنت” from the explainer, plus nine Arabic prompts recorded with the same Salama ID in Eleven v4. Their timestamps are in `dist/tales/audio/phonics.json`. The English pronunciations come from the normal and slow study tracks. Keep feedback and the pronunciation model separate so an Arabic prompt finishes before the target plays again.

## Bilingual playback in Unit 1, Lesson 1

Use the cast IDs in `dist/tales/audio/cast.json` for both languages. In the Arabic track, Clara voices narrator and weave, Salama voices Moshi and guide, and each child keeps the voice assigned to that character. The Arabic recordings use ElevenLabs V4. Reuse the approved take for cue `wind`, “هبّت الرياح، فانحنت النبتة الصغيرة.” The plant bends on the third word. Keep the displayed text in simple Arabic and use vowel marks when preparing recordings. Review pronunciation before replacing a take.

The four local audio banks are `story`, `story-ar`, `story-slow` and `story-ar-slow`. Each MP3 has a JSON map keyed by line number, containing start time, duration and word onsets relative to the line, all in seconds. Each chapter is a single contiguous slice. The slow recordings use pitch-preserving 0.8× tempo and longer pauses. The `story-help` bank contains Moshi’s one-time instruction and Arabic object names. English object names reuse `study`. No browser speech synthesis or online generation is required.

Run `node tools/check_story.cjs` from the repository root with linkedom 0.18 on the Node module path. This checks playback logic with simulated time and audio. For device testing, switch language during speech, try the translation while playing and paused, interrupt it with a seek, and replay each chapter with automatic advance disabled. Check narrow portrait and landscape layouts in both themes.
