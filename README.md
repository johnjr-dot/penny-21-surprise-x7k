# Penny's 21st birthday scrapbook

## Preview in VS Code
1. Open this folder in VS Code (File > Open Folder).
2. Install the "Live Server" extension.
3. Right-click `index.html` and choose "Open with Live Server".
4. The countdown lock is on, so you will see "Not yet, Penny". Add `?preview` to the address to see the real site, for example `http://127.0.0.1:5500/index.html?preview`.

## How it works
The site is a book. The cover opens onto the first page, and every page turns with the Next and Back buttons. She can also swipe left and right, or use the arrow keys on a computer. Long pages (like the letter) scroll inside the page.

## Keeping it smooth
The paper grain and desk weave are two tiny pictures, `images/noise.png` and `images/linen.png`; they must be uploaded with the rest. The finale photos in `images/gallery/` are sized for phones (900 px), so keep any new ones about that size.

## Folders
- `images/`: her photos (memory lane, goofy side, strips).
- `images/gallery/`: the finale photos, already resized and named `01_jpg.jpeg` up to `30_jpg.jpeg`. To add more, save them here as `31_jpg.jpeg`, `32_jpg.jpeg` and so on (raise `GALLERY_MAX` in `script.js` if you go past 30). `GALLERY_SKIP` lists photos left out, and `GALLERY_FOCUS` says which part of each photo stays in view.
- `audio/`: `ambient.mp3` (general song), `her-song.mp3` (her song), `message.m4a` (your voice).

## Make it yours (all in `script.js`, top section)
- `MEMORIES`, `STRIPS`, `GOOFY`: the photo pages.
- `FACTS`: "Things I know about you". The ones I wrote come from your reasons, so change any that are not exactly right.
- `REASONS`: the 21 reasons.
- `OPEN_WHEN`: the "Open when..." envelopes. I wrote starter notes. Make them yours.
- `MESSAGES`: messages from friends and family. Leave the list empty and the page is left out.
- `SCRATCH`: what is hidden under the scratch card.
- `SECRET`: the line she finds by tapping the red 21 on the cover.
- `UNLOCK_AT`: when the site opens (Nairobi time). Put `""` to switch the lock off.
- `GALLERY_*` and `FINALE`: the photo finale and its birthday message.
- `AMBIENT`, `SONG`, `VOICE`, `MIX`: the music and your voice message, and their volumes.
- The birthday letter is in `index.html`, inside `<article class="letter">`.

## Link preview (WhatsApp) and the countdown card
- The link preview is already set up for `https://johnjr-dot.github.io/penny-21-surprise-x7k/`. It uses the picture `images/preview.jpg`, so that file must be uploaded too. WhatsApp keeps an old preview for a while, so send the link to yourself first to check it.
- The countdown card shows a picture if you save one as `images/stitch.png` (a PNG with a see-through background works best). If the file is not there, the card simply shows no picture.

## Put it online with GitHub Pages
1. Sign in at github.com and create a new repository. Choose a name that is hard to guess (for example `penny-21-k7q2`), set it to Public, and do not tick "Add a README".
2. On the new repository page click "uploading an existing file". Open your project folder on your computer, select everything INSIDE it (`index.html`, `style.css`, `script.js`, `README.md`, and the `images`, `audio` and `videos` folders) and drag it into the browser. `index.html` must sit at the top level of the repository, not inside another folder.
3. Wait until every file has finished uploading, then click the green "Commit changes" button. Nothing is saved to the repository until you commit.
4. Go to Settings > Pages. Under "Build and deployment" choose "Deploy from a branch", pick the `main` branch and the `/ (root)` folder, then Save.
5. After a minute or two your link appears at the top of that page: `https://YOUR-USERNAME.github.io/REPO-NAME/`.
6. Open the link with `?preview` on the end, for example `https://YOUR-USERNAME.github.io/REPO-NAME/?preview`, on your phone. Without `?preview` you will see the countdown lock until her birthday.
7. To change something later, go to the repository, click "Add file" > "Upload files", drop the changed files in, and commit again. The site updates in about a minute.

Notes:
- The browser upload accepts files up to 25 MB each and about 100 files at a time. If you have more, upload the folders in two or three rounds.
- On a free account the repository, and every photo and video in it, is public to anyone who has the link. Keep the name hard to guess, and delete the repository or make it private after the birthday if you like.

## Test it on a real phone before Saturday
1. Phone and computer on the same Wi-Fi, Live Server running.
2. Find your computer's local IP (Windows: `ipconfig`, look for IPv4 Address).
3. On the phone, open `http://YOUR-IP:5500/index.html?preview`.
4. Check: sound, all the envelopes, the scratch card, the letter, and the finale scroll.