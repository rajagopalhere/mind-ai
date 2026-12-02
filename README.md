# MIND-AI: Lead Your Learning with AI

MIND-AI is a web app that helps high school students stay in charge when they learn with AI.
It is organized around four areas:

| Area | What students practice |
|---|---|
| **Manage AI** | Decide what help they want from AI and steer it until it fits their goal |
| **Interrogate AI** | Question and check what AI gives them before they use it |
| **Navigate AI** | Look beyond AI, to people and other sources, to fill gaps and check answers |
| **Deliberate AI** | Step back, ask whether AI is helping them learn, and adjust |

## How a session works

1. **About you:** name, grade (9–12) and prior AI use
2. **Pre-test survey:** 16 items, 4 per area, 6-point agreement scale
3. **Learning path:** students take a module only where their area score is below 80%
4. **Lessons:** 4 micro-lessons per module (narrated clip, deep dive, activity, myth-or-fact, two knowledge checks), plus a scored practice check
5. **Challenges:** three behavioral tasks
6. **Post-test survey:** the same 16 items, then a before/after results screen with badges

At the end, students click **Download JSON** (or **Copy JSON**) to hand in their data.

## Files

```
index.html             App shell (loads styles.css and app.js)
styles.css             All styles
app.js                 Content (lessons, survey items, challenges), routing, scoring, narration, data export
manifest.webmanifest   Lets students install the app (name, icon, colors)
sw.js                  Service worker: offline copy of the app
icons/                 App icons
.nojekyll              Tells GitHub Pages to serve files as-is
```

There is no build step and no server code. It is plain HTML, CSS and JavaScript.

## Run it on your computer

Service workers need a web server, so open it through a local server rather than double-clicking `index.html`:

```bash
cd mind-ai
python3 -m http.server 8000
```

Then open http://localhost:8000 in Chrome, Edge or Safari.

## Publish with GitHub Pages

1. Create a new **public** repository on GitHub (for example `mind-ai`).
2. Upload all files in this folder, including the `icons` folder and `.nojekyll`.
   - On the repository page: **Add file → Upload files**, drag everything in, then **Commit changes**.
   - Or with git:
     ```bash
     git init
     git add .
     git commit -m "MIND-AI app"
     git remote add origin https://github.com/YOUR-USERNAME/mind-ai.git
     git branch -M main
     git push -u origin main
     ```
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, select **main** and **/ (root)**, then **Save**.
4. After a minute or two, the site address appears at the top of that page, for example
   `https://YOUR-USERNAME.github.io/mind-ai/`.
5. Open it in a private/incognito window, and on a school device, to confirm it loads without signing in.

## Share it with students

Post the link in Google Classroom, Canvas, email or a QR code. Students don't need any account.

To give each student a study ID, add `?pid=` to the link:

```
https://YOUR-USERNAME.github.io/mind-ai/?pid=A1-023
```

Without it, the app creates an anonymous ID such as `anon-x7k2qp`.

Students can install it as an app:
- **Chromebook / Chrome / Edge:** install icon in the address bar, or menu → Install MIND-AI
- **iPhone / iPad (Safari):** Share → Add to Home Screen
- **Android (Chrome):** menu → Install app

## Data

- Everything is stored in the student's own browser (`localStorage`, key `mindai-study-v3`) until they download or copy their JSON file.
- Nothing is sent to a server. GitHub Pages only serves the files.
- Progress survives closing the tab on the same device and browser. It is lost if the browser data is cleared (some school devices do this at log-out).
- On shared devices, use **Start a new participant** on the results screen between students.
- The JSON file (`schema: mind-ai-session/v2`) includes: participant info, pre/post survey responses and area scores, learning path, per-lesson activity and knowledge-check results, challenge responses and scores, gamification (XP, badges) and a time-stamped event log.

## Narration

Lesson clips are read aloud with the browser's built-in text-to-speech (`speechSynthesis`).
The voice depends on the device and browser. Students can turn narration off with the speaker
button; captions and a transcript are always available.

## Updating the app

1. Edit the files (lesson content is near the top of `app.js`, in `LESSONS`; survey items are in `ITEMS`).
2. In `sw.js`, change `VERSION` (for example `mind-ai-v2` → `mind-ai-v3`) so installed copies update.
3. Commit and push (or upload the changed files). GitHub Pages redeploys automatically.

## Before running a study

- **Survey items are placeholder paraphrases.** Replace `ITEMS` in `app.js` with the exact AE-AI items
  (Dai et al., 2026, Appendix C) or your IRB-approved wording.
- The AE-AI scale was validated with university students in China; pilot it with your high school sample.
- The app collects student **names**. Confirm with your IRB how names are stored and matched, and whether
  parental consent and student assent are needed.
- The 80% routing cutoff is a design choice, not a validated threshold.

## Reference

The four areas are based on the Agentic Engagement with AI (AE-AI) scale:

Dai, Y., Liu, S., Zhou, S., Lai, S., Liu, A., & Lim, C. P. (2026). Redefining and measuring student agency in
AI-assisted learning: Development and validation of the Agentic Engagement with AI (AE-AI) scale.
*Computers & Education, 253*, 105687. https://doi.org/10.1016/j.compedu.2026.105687

Other sources used in the lessons are listed in each lesson's Sources section.

## License

No license has been chosen yet. Until one is added, others may view the code but have no permission to reuse it.
