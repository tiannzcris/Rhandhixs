# Rhandhixs — Randy Jr. D. Racadag

A responsive student portfolio built with React, TypeScript, and Vite. Static, with no backend, authentication, or database. Includes creative assignments, education, three separate Dean’s List awards, NatMILCon presenter recognition, TOPCIT assessments, seminars, and email contact.

## Run locally

Use Node.js 22.12 or newer (Node 22 is specified in `.nvmrc`). Open a terminal in this folder:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. In Windows PowerShell, use `npm.cmd` in place of `npm` if execution policy blocks npm’s PowerShell wrapper.

```powershell
npm run typecheck
npm run lint
npm run build
npm run preview
```

The production output is `dist/`. Use `npm ci` instead of `npm install` for a clean install from the included lockfile.

## Edit content and appearance

- `src/content.ts`: owner details, project descriptions, dates, awards, media paths, and contact settings. `profile.showPhone` is **false** by default; set it to `true` to display the supplied phone number. Frontend data is public even when a field is not rendered.
- `src/App.tsx`: page sections. `src/components/`: header, media previews, accessible native-dialog viewer, contact, and icons.
- `src/styles.css`: palette, typography, spacing, responsive styles, and reduced-motion behavior.
- `public/media/`: selected public WebP images, video posters, and optimized MP4 files.
- `public/fonts/`: locally served open-license fonts. Licenses are included.
- `index.html`: browser title, description, and social metadata.

Keep the full name as **Randy Jr. D. Racadag**. The Level 2 TOPCIT source says “Senior” by mistake; the public copy retains its original name wording, while the site uses Randy’s correct name. The 2027 degree completion is expected. Do not attach another year’s certificate to the text-only 2023–2024 award.

## Media and privacy

See [ASSET-MAP.md](ASSET-MAP.md) for every source-to-display mapping, video observations, and file sizes. Originals remain untouched in `reference-assets/`. That directory is excluded from Git and Vercel uploads, and denied by the local Vite server. Only selected display copies go into `public/`. Certificate copies conceal birthdates, certificate numbers, verification marks, and signatures with opaque masks. Metadata is stripped when exporting.

Videos are mounted only when their viewer opens, use `preload="metadata"`, native controls, and `playsInline`, and never autoplay. Closing the viewer pauses playback and removes its source. Full artwork and certificate images use `object-fit: contain`; viewers support full-size scrolling, Escape, native focus containment, and focus restoration.

Normal installs and builds do **not** need media tools. To regenerate assets locally (Windows tools are downloaded; keep `.tools/` ignored):

```powershell
npm install --prefix .tools --no-save sharp ffmpeg-static ffprobe-static @playwright/test @axe-core/playwright
node scripts/prepare-media.mjs
```

This script masks fixed coordinates in the supplied originals. If replacing a source image, recheck all masks and dimensions before publishing. Frame contact sheets and inspection metadata go to ignored `.qa/`. Fonts are already included. To replace them, install `@fontsource-variable/dm-sans` and `@fontsource-variable/playfair-display` with `npm install --prefix .tools/fonts --no-save`, then run `node scripts/prepare-fonts.mjs`.

## Git instructions for this workspace

At handoff, this folder was **not an initialized Git repository**. No remote URL was available, no commits were created, and nothing was pushed. Start here:

```powershell
git status
```

With the current state, “not a git repository” is expected. Choose the appropriate path below. Replace `<REPOSITORY-OWNER>` with the actual classmate’s GitHub username; this is a placeholder, not Randy’s account.

**If the GitHub `Rhandhixs` repository is empty:**

```powershell
git init -b main
git status
git check-ignore reference-assets/profile.jpg
git add .gitignore .vercelignore .nvmrc package.json package-lock.json tsconfig.json vite.config.ts eslint.config.js index.html vercel.json README.md ASSET-MAP.md VALIDATION.md src public scripts
git diff --cached --stat
git diff --cached --name-only
```

Review the staged file list. It should contain public display assets but **no** `reference-assets/`, `.tools/`, `.qa/`, `node_modules/`, or `dist/`. Then run these commands yourself when ready:

```powershell
git commit -m "Build Randy's student portfolio"
git remote add origin https://github.com/<REPOSITORY-OWNER>/Rhandhixs.git
git remote -v
git push -u origin main
```

If Git requests an identity, configure **your own** name and email for commits. Do not use Randy’s contact email as your identity. If a remote named `origin` already exists, inspect `git remote -v` before adding or changing it.

**If the GitHub repository already has commits:** clone it into a separate sibling folder first, then copy this implementation into that checkout, excluding `reference-assets/`, `.tools/`, `.qa/`, `node_modules/`, `dist/`, and any `.git/` directory. Preserve and review existing repository files. Run `git status`, inspect changes, then stage and commit. Do not force-push or overwrite remote history.

```powershell
git clone https://github.com/<REPOSITORY-OWNER>/Rhandhixs.git ..\Rhandhixs-github
```

## Deploy to Vercel through GitHub

After you push the reviewed files:

1. Sign in to Vercel using the repository owner’s GitHub account.
2. Select **Add New → Project**, grant access to the GitHub `Rhandhixs` repository if necessary, and import it.
3. Set **Framework Preset: Vite**, **Root Directory: `./`**, **Install Command: `npm ci`**, **Build Command: `npm run build`**, and **Output Directory: `dist`**. Select Node.js **22.x**. No environment variables are required.
4. Click **Deploy**. Once the build succeeds, open the URL Vercel provides and check images, video playback, mobile navigation, and email contact.
5. Share that actual production URL with Randy. Subsequent pushes to the configured production branch trigger new deployments.

`vercel.json` supplies the framework, build command, and output directory. Navigation uses section hashes, so no route rewrites are needed. [Vercel’s Vite documentation](https://vercel.com/docs/frameworks/frontend/vite) describes the supported integration. **This implementation has not been pushed or deployed.**

## Verification

See [VALIDATION.md](VALIDATION.md) for results and remaining limitations. To rerun browser checks, install the optional tools above, start `npm run dev`, and in a second terminal run:

```powershell
node scripts/check-browser.mjs
```

The QA script uses installed Google Chrome in headless mode; it checks 360, 768, and 1440 px layouts, all image viewers, both videos, navigation, email copying, missing assets, console errors, and automated accessibility. Screenshots and results stay in ignored `.qa/`.
