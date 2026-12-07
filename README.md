# Vocabulaire progressif · Study Companion (A2/B1)

A single-file study app (`index.html`) for *Vocabulaire progressif du français, niveau intermédiaire*.
Open `index.html` in any modern browser (works offline; the online translation fallback and Gist sync need a connection).

## Features
- Lesson (left page) and Exercises (right page) for each part, with a live score badge
- French speech with voice picker, speed slider, Play All with progress and highlighting, Stop
- Per-sentence Écouter (1.0x), Lentement (0.7x), Copy, Save Word/Phrase; global Show/Hide English
- Click any word to translate (built-in chapter dictionary, then MyMemory online) and save it
- Word Bank: stats, search, filters, mastered flag, flashcards, Anki CSV export
- Progress saved in `localStorage`; JSON backup/restore (merge or replace); optional GitHub Gist sync
- Chapter importer (paste or upload JSON); "Chapter 1 as example JSON" shows the format

## Listening & Shadowing Studio
A fourth tab with a filterable library (A2/B1/B2, YouTube or podcast) of 8 starter sessions, a session workspace
(YouTube embed with timestamp seeking, HTML5 audio, or French text-to-speech; speeds 0.75x–1.15x), 1–2 minute parts
with a part selector, Loop Current Part, Echo pauses, a bilingual line-by-line transcript with clickable words,
Listen/Echo/Shadow checklists, a voice recorder (MediaRecorder), and a Practice & Quiz tab (comprehension quiz,
dictation, speaking prompts with model answers). "+ Add New Listening Session" splits a pasted transcript (with or
without timestamps) into parts; sessions can also be imported/exported as JSON (click "Show an example" in that dialog).
The starter sessions are original scripts written in the style and level of the named resources, not real episode
transcripts. Words saved there go to the same Word Bank; listening sessions and progress are in `state.listening`
and are included in Save Backup, Load Backup and Gist sync. Voice recordings stay in memory only (not saved).

## Content
All 25 chapters (book pages 6–173, 62 parts) are built in. Lesson sentences, notes and exercises
were written for this app on the book's topics; they are not copied from the book.

## Data format (for importing chapters)
```
{ "chapters": [ { "id": "ch2", "number": 2, "title": "…", "titleEn": "…",
  "parts": [ { "id": "ch2p1", "title": "…", "titleEn": "…", "pages": "12–13", "intro": "…",
    "sections": [ { "heading": "…", "headingEn": "…", "sentences": [ { "fr": "…", "en": "…", "note": "…" } ] } ],
    "vocab": { "mot": "word" },
    "exercises": [ { "id": "ch2p1e1", "type": "mcq|tf|fill", "title": "…", "instruction": "…",
      "items": [ { "q": "… ___ …", "options": ["…"], "answer": "… | true/false", "accept": ["…"], "explain": "…", "say": "…" } ] } ] } ] } ] }
```
The importer also accepts `lesson` for `sections`, `prompt` for `q`, `bookPages` for `pages`, and fills in missing exercise ids.

## State (localStorage `vpf-study-state-v1`)
`{ version, words: [{ id, fr, en, example, mastered, chapterId, partId, createdAt, updatedAt }], answers: { "<exerciseId>#<itemIndex>": { value, correct, at } }, customChapters: [], settings: {…} }`.
Gist settings are stored separately in `vpf-study-sync-v1` and are never exported.
Add-ons can use `window.VPF` (`getState`, `save`, `render`, `speak(text, rate)`, `say`, `toast(msg)`, `openSaveModal({ term, sentence, sentenceEn })`, `tokenize`, `setTab`).

## Styling
Tailwind CSS is compiled and inlined, so there is no CDN. After adding new Tailwind classes, run `tools/build-css.sh`.
