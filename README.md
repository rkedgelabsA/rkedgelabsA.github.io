# Ryosuke Kawai (河合涼介) — Portfolio Site

A static, bilingual (EN / 日本語) portfolio site built with plain HTML, CSS, and JavaScript. No frameworks, no build step, no tracking.

## Files

- `index.html` — Main portfolio page (profile, work samples, services, process, contact)
- `style.css` — Responsive styles with visible focus states and `prefers-reduced-motion` support
- `script.js` — EN/JP language toggle (`data-en` / `data-ja`) and interactive TODO app saved in `localStorage`
- `work/lp-sample/index.html` — Standalone HTML/CSS sample landing page for a quiet late-open café

## Before Publishing

1. **Update the CrowdWorks link:** In `index.html`, replace the placeholder `https://crowdworks.jp/` link in the `#contact` section with your real CrowdWorks profile URL once it is live, and remove the reminder note below it.

## Publishing on GitHub Pages

Since the GitHub username is not set yet, replace `<username>` below with your actual GitHub username.

### Option A: User site (`https://<username>.github.io/`)

1. Create a new public repository on GitHub named `<username>.github.io`.
2. Initialize git in this folder and push the files to the `main` branch:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/<username>/<username>.github.io.git
   git push -u origin main
   ```

3. GitHub Pages will publish the site automatically at `https://<username>.github.io/` (usually within a minute or two).

### Option B: Project site (any repository name)

1. Create a new public repository on GitHub (for example, `portfolio`).
2. Push these files to the `main` branch.
3. In the repository on GitHub, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
5. The site will be published at `https://<username>.github.io/<repo-name>/`.
