# Surgery MCQ bank with explained answers

Live site: https://mostafa-med.github.io/surgery-mcq-bank/

A surgery question bank for exam revision, in one page: seven subjects, every answer explained,
and concept cards built from the questions you miss.

Subjects: Orthopaedic Surgery, Pediatric Surgery, Urology, GIT Surgery, Cardiothoracic Surgery,
Neurosurgery, Emergency Surgery.

## What it does

- Pick a subject, then a section, or take the whole subject in one run.
- Answer one question at a time. After you answer, the page shows whether you were right, why
  the correct option is right, a line under each wrong option saying why it is wrong, and the
  reference the point comes from.
- Missed questions go into a flashcard deck, and a card leaves the deck when you mark it learned.
- The Progress page shows accuracy per section, what to revise next, and can export your record
  as a code to carry to another device.

Your answers and marks are kept in this browser on this device. Nothing is sent anywhere and no
account is needed.

## Run it locally

Serve the folder over any static server, for example:

```
python3 -m http.server 8000
```

Then open http://localhost:8000/. There is no build step and no server code.

## Files

- `index.html` — the page.
- `main.js` — the built app, including the question data.
- `main.css` — styling. System fonts only; no font files are bundled.
- `bridge.js` — a small adapter that lets the app run on plain static hosting: it keeps saved
  state in this browser's localStorage and mirrors the current page into the URL hash.

## Notes

- Explanations say so plainly when the source book does not carry the point, instead of
  inventing a reason.
- Questions that refer to an image in the original paper say so, because the image is not on
  the page.
- Written for exam revision, not as a clinical protocol.
