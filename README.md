# Janipardy

A game-night quiz builder and host-controlled Jeopardy-style game. Edit the sample quiz, add categories and clues, then play with up to eight teams. Quizzes save automatically in the current browser; export a JSON file to back up or share a quiz and import it on another device. Scores and played clues last for the current page session. The **Opgeslagen quizzen** section includes a festival quiz and lets you save snapshots of your current quiz in the browser.

Open `index.html` in a browser or serve this directory as a static site. No build step or backend is required.

Each question can have an optional image: enter an image URL or choose an image file in the editor. Uploaded images are included in exported quizzes and use browser storage, so large images may need to be resized. Image URLs must be accessible to the browser.

For a video round, select **Video vóór de vraag** as the category type and enter a direct video file URL or a YouTube watch URL for each question. YouTube URLs can include `start` and `end` parameters in seconds. During play, use the video controls and select **Toon vraag** when ready. Video URLs must be accessible to the browser, and YouTube videos must allow embedding.

## GitHub Pages

Push these files to a public GitHub repository, then enable Pages in **Settings → Pages**, choosing **Deploy from a branch**, the `main` branch, and `/ (root)`. The app uses relative paths and works at either an organization site or a project site URL.
