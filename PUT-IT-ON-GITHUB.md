# Put The Skills Exchange on GitHub — plain steps

About 15 minutes. You need a GitHub account. Nothing here makes the site public until you choose to.

- **Repository:** `customerskillslibrary` (account `seanhughley12`)
- **Site address:** https://seanhughley12.github.io/customerskillslibrary/

Share links on the site and the link inside the "Download all skills" README already point to this address
(set in `content/site.json` → `site_url`).

> **Before anything goes public:** the library is a preview release and not yet approved for external
> distribution. Keep the repository **private** until you have publishing approval. (A private repository
> can only publish a Pages site on paid GitHub plans; on a free plan, wait for approval before switching it
> to public.)

## 1. Create the repository (private)

1. Go to https://github.com/new.
2. **Repository name:** `customerskillslibrary` (the site address ends in this name, and the build takes
   its base path `/customerskillslibrary/` from it automatically).
3. Choose **Private**. Leave "Add a README" unticked.
4. Select **Create repository**.

## 2. Put the folder in it

**Easiest (no software):**
1. On the new repository page, select **uploading an existing file**.
2. Open the `skills-exchange-app` folder on your computer, select everything inside it **except**
   `node_modules`, `dist`, `dist-portable` and `.cache` (if present), and drag it into the browser.
   Make sure the hidden `.github` folder is included (on Windows: View → Show → Hidden items).
3. Write a short message such as "First version" and select **Commit changes**.

**If you use Git:** in the folder, run
`git init -b main && git add . && git commit -m "First version" && git remote add origin https://github.com/seanhughley12/customerskillslibrary.git && git push -u origin main`.

## 3. Turn on GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab. A run called **Deploy to GitHub Pages** starts on its own after each upload
   (or select it and choose **Run workflow**). It takes 2–4 minutes; a green tick means it worked.

## 4. Find the site address

Back in **Settings → Pages**, the address is shown at the top:
`https://seanhughley12.github.io/customerskillslibrary/`. Open it, try a skill page and a Download button,
then refresh the page to check deep links work.

## 5. Pre-launch: hidden from search engines (on for now)

While the site is being tested, every page tells search engines not to list it
(`<meta name="robots" content="noindex, nofollow">`), and the build adds a `robots.txt` with `Disallow: /`.
People with the link can still open it. (Search engines only read `robots.txt` at the root of
`seanhughley12.github.io`, so the meta tag on each page is what actually keeps the site out of results.)

**To turn it off at launch:** in the repository open **Settings → Secrets and variables → Actions →
Variables**, select **New repository variable**, name it `SX_PRE_LAUNCH`, value `0`, and save. Then open
**Actions → Deploy to GitHub Pages → Run workflow**. After the run, the pages no longer carry the
`noindex` tag and there is no `robots.txt`. To turn it back on, delete the variable (or set it to `1`) and
run the workflow again. Locally the same switch is the environment variable `SX_PRE_LAUNCH=0`.

## 6. Updating later

Upload the changed files again (or push), and the site rebuilds automatically. To pick up new skills, run
`npm run sync` first (see README), then upload `catalog/` and `public/`.

## If something goes wrong

| What you see | What to do |
|---|---|
| The Actions run fails at "npm ci" | Make sure `package.json` and `package-lock.json` were both uploaded; if they were, see below |
| The site shows a blank page | Check the repository name matches the address; the build uses it automatically |
| "Pages" is not available on a private repo | Your plan doesn't support it; wait for approval, then make the repo public |
| A Download gives "not found" | The `public/skills` folder was not uploaded — upload it again |

### If `npm ci` fails on the first Actions run

The `package-lock.json` in this folder was prepared without internet access, so GitHub may reject it the
first time. The fix takes a minute on any computer with Node.js 22.18 or later: open a terminal in the
`skills-exchange-app` folder, run `npm install --package-lock-only` once (it only rewrites
`package-lock.json` and installs nothing), then commit the updated `package-lock.json` and push it (or
upload just that file on GitHub with **Add file → Upload files**). The workflow starts again on its own and
should pass.
