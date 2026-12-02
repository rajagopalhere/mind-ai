# MIND-AI: Undergraduate Edition

MIND-AI (Manage, Interrogate, Navigate, Deliberate) is a microlearning course that helps learners stay in charge when they learn with generative AI. The four modules follow the four areas of the AE-AI scale (Dai et al., 2026). Lesson content comes from the researcher's module notes and is grounded in the learner-agency literature cited in each lesson.

The app is a static website with no build step and no server code. Researchers enter pre-test scores from Qualtrics, the app routes each participant through the modules they need, and it records how they interact with each lesson.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | The page |
| `styles.css` | All styles |
| `app.js` | Lesson content, routing, narration, researcher tools and data export |
| `sw.js` | Offline cache (lets the app work offline and be installed) |
| `manifest.webmanifest`, `icons/` | App name and icons for "Add to Home Screen" |
| `google-apps-script/Code.gs` | Optional: receives session data into a Google Sheet. This file is **not** part of the website |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## 1. Put the files on GitHub

1. Sign in to GitHub and create a new repository (for example `mind-ai-ug`). For GitHub Pages on a free account, the repository needs to be **Public**.
2. On the new repository page, choose **uploading an existing file**.
3. Unzip the download, open the folder, select **everything inside it** (including the `icons` and `google-apps-script` folders) and drag it into the upload area. Upload the files themselves, not the outer folder.
4. Click **Commit changes**.

Hidden files: on a Mac, `.nojekyll` and `.gitignore` are hidden. Press Cmd+Shift+. in Finder to show them before you drag. The app still works without them.

## 2. Turn on GitHub Pages

1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**, then choose the **main** branch and the **/ (root)** folder, and click **Save**.
3. After a minute or two, the page shows your address, usually `https://YOUR-USERNAME.github.io/mind-ai-ug/`.

GitHub's menus change from time to time. If a label here doesn't match, see GitHub's own "Configuring a publishing source for your GitHub Pages site" help page.

## 3. Connect the Google Sheet (recommended)

The app always saves each session on the device it runs on. With the Sheet connected, every device also sends its sessions to one Google Sheet.

1. Create a new Google Sheet, then open **Extensions → Apps Script**.
2. Delete the starter code, paste in all of `google-apps-script/Code.gs`, and save.
3. Click **Deploy → New deployment**. Choose the type **Web app**, set **Execute as: Me** and **Who has access: Anyone**, then click **Deploy** and approve the permissions.
4. Copy the **Web app URL**. It ends in `/exec`.
5. Paste the URL into the app, in one of two ways:
   - **For every device (recommended):** in `app.js`, find `const SHEET_URL_DEFAULT="";` near the start of the researcher section and paste the URL between the quotes. Upload the changed `app.js` (step 5 below).
   - **For one device only:** open the app, click **Researcher dashboard** at the bottom of the sidebar, enter your PIN, paste the URL under Settings and click **Save URL**.
6. In the dashboard, click **Send a test row**. Then check that a **Test** tab with a new row appears in your Sheet.

The Sheet gets four tabs:
- **Summary:** one row per session, with scores, path, challenge scores and applied-item word counts.
- **Lessons:** one row per lesson.
- **Events:** one row per logged action, for analysing interaction patterns.
- **Test:** rows from the test button.

Sending the same session again replaces its earlier rows, so it doesn't create duplicates.

If you change `Code.gs` later, use **Deploy → Manage deployments → Edit → Version: New version** so the same URL runs the new code.

## 4. Run a session

1. Open the app and click **Start**.
2. **Researcher PIN:** the first time on each device, create a 4–8 digit PIN. It protects the score screens and the dashboard on that device. It can't be recovered, but you can set a new one with **Change PIN** in the dashboard while you are signed in.
3. **Participant setup:** type the participant code (it must match Qualtrics) and the four pre-test area sums. Each sum is that area's four items, so it ranges from 4 to 24. Areas below 80% are taken as modules; areas at 80% or above get a two-minute overview instead.
4. The participant works through their learning path and the three challenges.
5. **Post-test scores:** after the participant completes the post-test in Qualtrics, enter the four sums. The results screen then shows the before/after view and saves the session.
6. Click **Start a new participant** for the next person. Earlier sessions stay in the dashboard.

To pre-fill the participant code, add it to the link: `https://YOUR-USERNAME.github.io/mind-ai-ug/?pid=UG-014`.

## 5. Updating the app

1. Edit or replace the changed files in the repository (open the file, click the pencil icon, or upload the new version).
2. In `sw.js`, change `VERSION` (for example `mind-ai-ug-v1` to `mind-ai-ug-v2`) and commit. Devices that installed the app then pick up the new files.

## Where the data lives

- **On each device:** browser storage (localStorage and IndexedDB). Clearing site data or using a private window deletes it, so export it or use the Sheet.
- **Researcher dashboard:** lists all sessions on that device. It can export summary, lessons and events as CSV, and all sessions as JSON. It can also view a session's timeline, resend to the Sheet, or delete a session.
- **Google Sheet:** if connected, as described in step 3.

The app collects participant codes, not names. Lesson polls ("Before you start") are not saved or sent. The applied-item text that participants type **is** saved and sent, so tell participants not to include personal information. Keep the repository free of participant data: don't commit exported files. The `.gitignore` excludes `*.csv` and `mind-ai-ug_*.json` for that reason.

## Before collecting data

- [ ] Get IRB or ethics approval for the procedures, the data you store, and the Google Sheet.
- [ ] Run a full test session on the devices you'll use, with the Sheet connected, and check all four tabs.
- [ ] Decide who runs the score-entry screens. The app is designed for a researcher-controlled device. On a new device, the first person to reach Participant setup creates the PIN.
- [ ] Review the open content flags in the module notes. For example, Fang & Zhou (2025) still needs verification, and the Li (2026) quotes need a spot-check.
- [ ] Narration uses the browser's built-in voice, so it sounds different on each device and browser. The module notes recommend human narration for the final version.

## References

Dai, Y., Liu, S., Zhou, S., Lai, S., Liu, A., & Lim, C. P. (2026). Redefining and measuring student agency in AI-assisted learning: Development and validation of the agentic engagement with AI (AE-AI) scale. *Computers & Education, 253*, Article 105687. https://doi.org/10.1016/j.compedu.2026.105687

Each lesson's own sources are listed inside the app under "Sources behind this lesson".
