# Peer Review tool

A one-page tool students use to review a partner's Firefly board against a rubric. They rate each part of the rubric, write what they see, and copy a finished comment to paste onto their partner's board.

Nothing students type is saved or sent anywhere. There is no login and no data collected.

## Put it on GitHub Pages (about 5 minutes)

1. Sign in to GitHub and click **New repository**. Name it something like `peer-review`. Choose **Public** (GitHub Pages is free for public repositories). Click **Create repository**.
2. On the new repository page, click **uploading an existing file**. Drag in **index.html** and **config.js**, then click **Commit changes**.
3. Go to **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Choose branch **main** and folder **/ (root)**, then click **Save**.
4. Wait a minute or two. The page shows your link, which looks like `https://YOUR-USERNAME.github.io/peer-review/`.
5. Open the link and test it before you share it.

Share the link in Google Classroom or as a QR code.

## Changing the rubric (edit config.js only)

On GitHub, open **config.js** and click the pencil icon. Each project is one entry in `rubrics`. You can give the rubric in either of two ways:

- **tsv:** paste rows between the backticks. You can copy them straight from a sheet, or use **Copy current rubric** in the Feedback Card Builder. Columns are `Label, Standard, Criterion, 4, 3, 2, 1`.
- **csvUrl:** the link from **File > Share > Publish to web** in Google Sheets, with that tab and **Comma-separated values (.csv)** selected. The page reads the sheet each time it loads, so you can fix wording without touching GitHub.

Peer review uses the level 3 wording as "the target" shown to students. The other levels are optional and show under "See all levels."

For a Spanish version, add `tsvEs` (or `csvUrlEs`). The criteria must be in the same order as the English version. Students switch languages with the buttons at the top of the page.

Click **Commit changes**. The page updates in a minute or two.

## Links that go straight to a project or language

- `https://YOUR-USERNAME.github.io/peer-review/?lang=es` opens in Spanish.
- `https://YOUR-USERNAME.github.io/peer-review/?rubric=dwm` opens the project whose `id` is `dwm`.
- Combine them: `?rubric=dwm&lang=es`

## Other settings in config.js

- `showStandards: true` shows standard codes like GA2.2 next to each part.
- `showHypotheticalScore: false` hides the estimated score (the average of the ratings, out of 4). Goes beyond is 4, Meets it is 3, Almost there is 2, and Not yet is 1.
- `missingCountsAsZero: true` counts parts marked "Not on the board" as 0 instead of leaving them out of the average.
- `colorSquares: false` turns off the colored squares in the comment (use this if they show up as empty boxes on your computers).
- `defaultLanguage: "es"` opens in Spanish unless the link says otherwise.
- `title`, `titleEs`, and `mark` change the heading and the letter in the maroon tile.

## Things to know

- Because the repository is public, so is the rubric text. Do not put student names, passwords, or private links in config.js.
- Students on shared lab computers: the page keeps nothing after it closes. It warns them if they try to leave with work in progress.
- Students can also **Copy as image** or **Save image**. The image is a picture of the comment, so it goes onto the board as a picture next to the work. It can't be edited once pasted.
- Copying to the clipboard works on the GitHub Pages link (it uses https). If a browser blocks it, students see a message and can select the text and copy by hand.
