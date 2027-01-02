# Updating y0h.co

For agents (and humans) adding a project to the home page.

Plain static site. No build step, no framework. Keep it that way.

## Add a project

1. **Put it in its own folder**: `my-project/index.html`.
   - Lowercase, hyphenated name. Links are case-sensitive.
   - Use relative paths inside the folder. Don't load anything from another project.
   - Hosted on another site? Skip this step and link to its `https://` URL.
2. **Make a tile image**: `img/tiles/my-project.jpg`
   - 640x400 (16:10), under about 80 KB.
   - Use a real screenshot. Logo or main character centred, readable at 200px wide.
3. **Add a tile** in `index.html`, as the first item in `<main class="tiles">` (newest first):

   ```html
   <a class="tile" href="my-project/index.html">
      <img src="img/tiles/my-project.jpg" width="640" height="400" alt="">
      <h2>My Project</h2>
      <p>One short, true sentence. About 50 characters.</p>
   </a>
   ```

   No CSS changes needed. The grid adds columns and rows by itself.
4. **Give the project page** a `<title>`, a viewport tag and link-preview tags.
   Copy the `og:` / `twitter:` block from `MoonVibePatrol/index.html`.
   The share image is 1200x630.

Shrink a screenshot to tile size (`pip install pillow`):

```python
from PIL import Image, ImageOps
img = Image.open("shot.png").convert("RGB")
ImageOps.fit(img, (640, 400)).save("img/tiles/my-project.jpg", quality=84)
```

## Check before pushing

```bash
python -m http.server 8000
```

Open http://localhost:8000 and check:

- [ ] The new tile opens the project, with no 404s or console errors
- [ ] Home page looks right at phone (390px) and desktop (1440px) width
- [ ] The project works with touch as well as keyboard
- [ ] Changed pGAUNTLET's rules (`sim.js`)? `node pgauntlet/js/sim.test.mjs` prints `ok`
- [ ] Changed Lawn Darts' rules (`sim.js`)? `node lawn-darts/js/sim.test.mjs` prints `ok`

## Deploy

Pushing to `master` deploys to y0h.co (Azure Static Web Apps, see `.github/workflows/`).
A pull request into `master` gets its own preview URL. Work on a branch, and only
merge or push to `master` when the owner says so.

## Leave alone

- `js/shader.js`: the sunset background. The owner wants it kept.
- `.well-known/`: Tesla API key file. Deleting it breaks that integration.
- `WhichLogin/privacypolicy.html`: linked from outside, not from the home page.
- Existing project URLs. People have them bookmarked.

## Never commit

Everything in this repo is served publicly, **including this file**.
No passwords, keys, tokens or private notes. No `node_modules`.

## Where things are

| What | Where |
|---|---|
| Tiles and page text | `index.html` |
| Colours, layout, tile look | `css/styles.css` |
| Tile images | `img/tiles/` |
| Background | `js/shader.js` |
| Music | `js/audio.js` |
