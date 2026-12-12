# Our Little World

A one-year anniversary website: HTML, CSS and plain JavaScript. No install, no server.

## Publish on GitHub Pages
1. Create a GitHub repository and upload everything inside this folder (index.html must be at the top level).
2. Settings → Pages → Source: "Deploy from a branch" → branch `main`, folder `/ (root)` → Save.
3. After a minute your site is at `https://YOUR-NAME.github.io/REPO-NAME/`.
You can also just double-click `index.html` to test locally.

## What to edit (look for `[ADD ... HERE]`)
| What | File |
|---|---|
| Opening message | `index.html` (`gift-note`) |
| Home introduction | `index.html` (`class="intro"`) |
| Memories, dates, photos | `js/memories.js` |
| Appreciation messages (flowers) | `js/garden.js` |
| Letters | `js/letters.js` |
| Quiz questions, answers, results | `js/quiz.js` |
| The 365 reasons | `js/reasons.js` |
| Final surprise message | `js/surprise.js` |
| Music | put `anniversary.mp3` in `assets/audio/` |

Keep the quotes `'...'` and commas when editing. To add an item, copy a whole `{ ... },` line.

## Adding photos
Copy photos into `assets/images/`, then write `photo:'assets/images/my-photo.jpg'` in `js/memories.js`. A wrong path just shows the placeholder.

## Files
`js/navigation.js` helpers/cards/popup · `main.js` gift + sparkles · `music.js` optional music · one file per section. CSS: `style.css` (design), `animations.css` (motion, reduced-motion aware), `responsive.css` (tablet/desktop).
