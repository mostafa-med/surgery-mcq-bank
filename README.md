# Surgery practice and review

A single-page study site for the Kasr Alainy surgery block: Orthopaedic, Pediatric, Urology,
GIT and Cardiothoracic question banks with explanations and concept cards.

Open the site and pick a subject. Answers, marks and flashcards are kept in this browser on
this device; nothing is sent anywhere. The Progress page can export your record as a code to
carry to another device.

## Files

- `index.html` — the page.
- `main.js` — the built app, including the question data.
- `main.css` — styling. It uses system fonts only; no font files are bundled.
- `bridge.js` — a small adapter that lets the app run on plain static hosting: it keeps saved
  state in this browser's localStorage and mirrors the current page into the URL hash.

## Publishing

Serve the folder as-is over HTTPS (GitHub Pages, or any static host). No build step, no server
code, no external requests.

## Updating

Replace `main.js` (and `main.css` and `assets/` if they changed) with a newer build. The saved
progress lives in the browser under keys beginning `study-site:`, so replacing the files does
not clear anyone's answers.
