# The Mystery Jar

Shake a glowing glass jar of notes to reveal a surprise activity: Chill, Adventure, Together or Random (25 ideas each). Save favourites on your device. No account, no database, works offline.

## Files
- `index.html`: the whole app (layout, styling and behaviour)
- `manifest.webmanifest`: app name, icon and full-screen settings, used for "Add to Home Screen"
- `sw.js`: the service worker, which saves the app on the phone so it works offline
- `icons/`: the app icon in every size
- `fonts/`: the two typefaces, stored locally so they work offline

## Host it for free (GitHub Pages)
1. Put these files in a public GitHub repository.
2. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
3. After a minute the app is live at `https://<your-username>.github.io/<repository-name>/`.

It also works on any static host (Netlify, Cloudflare Pages, Vercel): upload the folder as-is, no build step.

## Install on iPhone
Open the link in **Safari**, tap **Share**, then **Add to Home Screen**. It opens full-screen from its own icon.

## Updating
After changing any file, raise `VERSION` in `sw.js` (for example to `mystery-jar-v2`) so installed copies pick up the change.

Favourites are stored in the browser on each device (localStorage), so they aren't shared between devices.
