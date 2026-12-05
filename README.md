# Adult Creator Landing Page — GitHub Pages Edition

A premium, dark-themed, fully responsive **landing page for adult content creators** — your single official "link hub" with profile, free previews, verified platform links, socials and business contact.

It is a **100% static website** (plain HTML, CSS and JavaScript). There is **no backend, no database, no PHP, no Node.js server and no build step**. You edit one settings file, upload the folder to GitHub, and GitHub Pages hosts it for free with HTTPS.

> ⚠️ **Content note:** this template ships with tasteful, non-explicit, AI-generated placeholder photos. The website itself is meant to host **only free promotional previews**. All paid and explicit content stays on the subscription platforms, which run their own payments and age checks.

---

## Contents

1. [Project overview](#1-project-overview)
2. [Features](#2-features)
3. [Project structure](#3-project-structure)
4. [Installation (download → open locally)](#4-installation)
5. [Customization guide](#5-customization-guide)
6. [GitHub Pages deployment guide (step by step)](#6-github-pages-deployment-guide)
7. [Custom domain & HTTPS](#7-custom-domain--https)
8. [Updating the website later](#8-updating-the-website-later)
9. [SEO & social sharing](#9-seo--social-sharing)
10. [Troubleshooting](#10-troubleshooting)
11. [Privacy, security & legal notes](#11-privacy-security--legal-notes)
12. [Limitations & external dependencies](#12-limitations--external-dependencies)
13. [Testing performed](#13-testing-performed)
14. [Credits & license](#14-credits--license)

---

## 1. Project overview

| | |
|---|---|
| **Purpose** | Central official website for a creator: who you are, what you make, free previews, and links to every real platform (protects fans from impersonators). |
| **Tech stack** | HTML5, CSS3 (custom properties), vanilla JavaScript (ES5-compatible, no frameworks, no libraries). |
| **Hosting** | Any static host. Built for and tested against **GitHub Pages** (user sites *and* project sites). Also works on Netlify, Cloudflare Pages, Vercel static, or any web server. |
| **Build process** | None. What you upload is what is served. |
| **Dependencies** | None at runtime. Fonts and icons are bundled inside the package; no CDN calls. |

---

## 2. Features

**Design & UX**
- Premium dark theme (default) + optional light theme, remembered per visitor
- Elegant serif/sans pairing (Cormorant Garamond + Manrope), self-hosted
- Configurable accent colours (rose-gold + wine by default)
- Subtle animations (reveal-on-scroll, hover lifts, slow hero zoom), all switched off automatically for visitors who prefer reduced motion
- Mobile-first layout; tested breakpoints for phones, tablets, laptops and desktops; no horizontal scrolling

**Sections**
- **Hero:** name, avatar, badge, tagline, short bio, featured-platform call to action, social icons, stats strip, 18+ disclaimer, optional background image *or* video
- **About:** biography paragraphs, portrait, general location, personality tags, interests, personal quote
- **Content categories:** customizable cards with icons and tags
- **Preview gallery:** responsive grid, category filters, lazy-loaded thumbnails, lightbox (keyboard + swipe), video support, "Free preview" badge on every item, a notice banner, and a "members-only" teaser card so free previews are clearly separated from paid content
- **Subscription platforms:** cards with logo, description, price, perks, "featured" highlight and external-link labels. OnlyFans, Fansly, Patreon, ManyVids, LoyalFans and a custom template are included; each can be switched on or off
- **Social media:** Instagram, X, Reddit, TikTok, YouTube, Telegram, Bluesky, Threads, Discord, Snapchat, Twitch, Linktree and custom links
- **Contact:** business, collaboration and management emails with "Email" and "Copy" buttons, plus an optional external form link. There is **no fake form**
- **Footer:** copyright (auto year), socials, privacy notice and terms (pop-up dialogs), adult disclaimer, age notice, "Reset age notice" link

**Age notice**
- Full-screen 18+ overlay on first visit, with ENTER and EXIT buttons
- The page behind it is blurred and non-interactive (`inert`)
- Choice remembered in `localStorage` (default 30 days) or `sessionStorage`
- "Reset age notice" in the footer shows it again
- Clearly labelled as a self-declaration notice, **not** legal age verification

**Technical**
- One central settings file: `assets/js/config.js`
- Only relative paths, so it works at `https://user.github.io/` **and** `https://user.github.io/repo-name/`
- Self-contained `404.html` that works at any URL depth and finds the correct home link
- GitHub Actions workflow with an automatic **pre-deploy check** for config typos, missing images and wrong path case
- SEO: title, description, canonical, Open Graph, Twitter card, JSON-LD (`ProfilePage` + `Person`), `rating` meta tags, favicon set, web manifest, `robots.txt`, `sitemap.xml`
- Accessibility: semantic landmarks, skip link, keyboard-operable menus, dialogs and lightbox, focus trapping, visible focus rings, alt text from config, ARIA labels on icon buttons, readable contrast in both themes
- Security: config text is inserted as text (not HTML), `javascript:` URLs are blocked, external links use `rel="noopener noreferrer nofollow"`, no cookies, no trackers, no API keys

---

## 3. Project structure

```
adult-creator-landing-page/
├── index.html                  ← the page (structure + SEO tags)
├── 404.html                    ← self-contained "page not found"
├── README.md                   ← this guide (not published by the workflow)
├── LICENSE                     ← MIT (code) + third-party notices
├── robots.txt                  ← search-engine rules
├── sitemap.xml                 ← page list for search engines
├── site.webmanifest            ← app name/icons for phones
├── CNAME.example               ← template for a custom domain
├── .nojekyll                   ← tells GitHub not to run Jekyll (branch mode)
├── .gitignore                  ← keeps private/ and paid/ folders out of Git
│
├── assets/
│   ├── css/
│   │   ├── themes.css          ← fonts + dark/light colour variables
│   │   └── style.css           ← layout & components
│   ├── js/
│   │   ├── config.js           ← ★ EDIT THIS: all your content & settings
│   │   ├── icons.js            ← icon library (auto-generated, don't edit)
│   │   ├── utils.js            ← shared helpers
│   │   ├── age-verification.js ← 18+ overlay
│   │   ├── gallery.js          ← gallery, filters, lightbox
│   │   └── main.js             ← renders sections, theme, navigation
│   ├── fonts/                  ← self-hosted .woff2 fonts
│   ├── images/
│   │   ├── profile/            ← avatar.jpg (square), portrait.jpg (tall)
│   │   ├── gallery/            ← full-size preview images
│   │   │   └── thumbs/         ← small versions for the grid
│   │   ├── backgrounds/        ← hero.jpg
│   │   ├── social/             ← og-image.jpg (link preview, 1200×630)
│   │   └── icons/              ← favicon.svg/png, apple-touch-icon.png
│   └── videos/
│       └── previews/           ← optional free teaser clips (.mp4)
│
└── .github/
    ├── workflows/deploy.yml    ← automatic GitHub Pages deployment
    └── scripts/check-site.cjs  ← pre-deploy safety check
```

---

## 4. Installation

### 4.1 Download and extract the ZIP
1. Download `adult-creator-landing-page.zip`.
2. **Windows:** right-click the file → **Extract All…** → **Extract**.
   **Mac:** double-click the ZIP.
3. You now have a folder called `adult-creator-landing-page`.

> 💡 Files and folders starting with a dot (`.github`, `.nojekyll`, `.gitignore`) are hidden by default.
> **Windows:** File Explorer → View → Show → *Hidden items*. **Mac:** press `Cmd + Shift + .` in Finder.
> They matter: `.github` contains the deployment workflow.

### 4.2 Open the site on your computer
**Option A, quickest:** double-click `index.html`. It opens in your browser and everything works, including the gallery, age notice and theme.

**Option B, closest to the real website:** run a tiny local web server. You only need this if something behaves differently online.
- If Python is installed: open a terminal in the folder and run `python -m http.server 8000`, then visit <http://localhost:8000>
- Or use the free **Live Server** extension in VS Code (right-click `index.html` → *Open with Live Server*)

### 4.3 Edit the configuration
Open `assets/js/config.js` in any text editor. Use **VS Code** (free) if you can, because it highlights mistakes. Notepad or TextEdit in *plain text* mode also works. Change the text between the quotes, save, then refresh the browser.

### 4.4 Replace images
See [5.4 Images](#54-images--add-remove-replace) below.

---

## 5. Customization guide

Everything below happens in **`assets/js/config.js`** unless stated otherwise.

**The 4 golden rules**
1. Change only what is *between quotes*: `displayName: "Your Name",`
2. Keep the comma at the end of each line.
3. Paths have **no leading slash** and match the file name **exactly** (UPPER/lower case matters online).
4. After saving, hard-refresh: **Ctrl + Shift + R** (Windows) / **Cmd + Shift + R** (Mac).

### 5.1 Creator information
```js
creator: {
  displayName: "Your Stage Name",
  handle: "@yourhandle",          // "" to hide
  tagline: "Your one-liner.",
  badge: "Verified official site", // "" to hide
  shortBio: "One or two sentences…",
  location: "Somewhere in Europe", // general region only
  status: "New content every week",
  highlights: [ { value: "5+", label: "Years creating" }, … ],
},
about: {
  paragraphs: [ "Paragraph one…", "Paragraph two…" ],
  personality: ["Glamorous", "Playful"],
  interests: ["Fashion", "Travel"],
  quote: "Your favourite motto",     // "" to hide
},
```
Also update the site title and description in `site: { … }`.

### 5.2 Social links
```js
socials: { items: [
  { enabled: true, network: "instagram", label: "Instagram", handle: "@you", url: "https://www.instagram.com/you/" },
  …
]}
```
- Hide a network: set `enabled: false`.
- Add one: copy a line and change it. Supported icons: `instagram, x, reddit, tiktok, youtube, telegram, threads, bluesky, discord, snapchat, twitch, linktree`. Anything else shows a globe icon (use `"link"`).
- Social icons appear automatically in the hero, the Social section and the footer.

### 5.3 Subscription platforms
```js
{
  enabled: true,            // false = hidden
  featured: true,           // highlighted + used for the main hero button (use on ONE platform)
  name: "OnlyFans", icon: "onlyfans",
  url: "https://onlyfans.com/your-username",
  description: "…",
  price: "$9.99", period: "/ month",   // "" to hide price
  priceNote: "Bundle discounts available",
  perks: ["Full sets", "DMs"],
  buttonLabel: "Subscribe on OnlyFans",
},
```
- **Add a platform:** copy a whole `{ … },` block, paste it below, and edit it.
- **Remove:** set `enabled: false` (keeps it for later) or delete the block including its trailing comma.
- Icons with real logos: `onlyfans, patreon, kofi, buymeacoffee, linktree, twitch, discord, telegram`. Platforms without a free official logo (`fansly, manyvids, loyalfans`, or anything else) show a coloured monogram badge, which is automatic and never a broken image.
- **You don't have to use every platform.** Only enable the ones you actually have.

### 5.4 Images: add, remove, replace

| Image | File | Recommended size |
|---|---|---|
| Avatar (hero circle) | `assets/images/profile/avatar.jpg` | square, 480×480 or larger |
| About portrait | `assets/images/profile/portrait.jpg` | portrait, ~720×1080 |
| Hero background | `assets/images/backgrounds/hero.jpg` | landscape, ~1600×900 |
| Link preview | `assets/images/social/og-image.jpg` | exactly 1200×630 |
| Gallery full-size | `assets/images/gallery/NAME.jpg` | long side ≤ 1600 px |
| Gallery thumbnail | `assets/images/gallery/thumbs/NAME.jpg` | ~520 px wide |

**Replace an image (easiest):** save your new photo with the *same file name* in the same folder, overwriting the old one. Nothing else to change.

**Add a gallery image:**
1. Copy `my-photo.jpg` into `assets/images/gallery/`. Optionally put a smaller copy with the same name in `assets/images/gallery/thumbs/`.
2. In `config.js → gallery.items`, add a line:
   ```js
   { type: "image", src: "assets/images/gallery/my-photo.jpg", thumb: "assets/images/gallery/thumbs/my-photo.jpg",
     width: 1080, height: 1350, category: "Photoshoots", alt: "Describe the photo for screen readers", caption: "Shown in the lightbox" },
   ```
   - No thumbnail? Leave out `thumb` and the full image is used.
   - `width`/`height` = the photo's pixel size (right-click → Properties/Get Info). Landscape images automatically span two columns.
   - `category` creates the filter buttons automatically.

**Add a video preview:** copy an `.mp4` into `assets/videos/previews/` and add
`{ type: "video", src: "assets/videos/previews/teaser.mp4", poster: "assets/images/gallery/thumbs/teaser.jpg", width: 1080, height: 1920, category: "Videos", alt: "…", caption: "…" },`

**Remove a gallery image:** delete its line in `config.js`, then optionally delete the files.

**Tips**
- Use lowercase file names with dashes: `beach-sunset.jpg` ✅, not `Beach Sunset (1).JPG` ❌
- Compress photos before uploading (free: <https://squoosh.app>), aiming for ≤ 300 KB per full image and ≤ 80 KB per thumbnail.
- `.jpg`, `.png`, `.webp` and `.avif` all work.
- **Everything in `assets/` is public.** Never put paid, private or subscriber-only files there. Keep originals in a `private/` folder, which `.gitignore` excludes from Git.

### 5.5 Theme colours
```js
theme: {
  defaultMode: "dark",   // or "light"
  allowToggle: true,     // false hides the sun/moon button
  accent: "#e3a587",     // buttons & highlights
  accent2: "#c2456b",    // gradients & glows
},
```
Ideas: champagne `#d9b77e` + plum `#7b3fa0`, crimson `#ff5a6e` + `#8a1538`, ice `#9ad0ff` + `#5b5bd6`.
For deeper changes (backgrounds, text colours) edit the variables in `assets/css/themes.css`.

### 5.6 Content categories
```js
categories: { items: [
  { icon: "sparkles", title: "Exclusive Content", description: "…", tag: "Members" },
]}
```
Icons: `sparkles, camera, film, image, crown, star, heart, gem, flame, gift, clapperboard, calendar, users, zap, lock, eye-off, clock, message-circle, badge-check`. Add, remove or reorder lines freely. Removing all of them hides the section.

### 5.7 Contact information
```js
contact: {
  email: "business@yourdomain.com",
  collabEmail: "collabs@yourdomain.com",   // "" hides the card
  management: { name: "…", company: "…", email: "…" }, // email "" hides the card
  formUrl: "",                               // optional external form link
},
```
GitHub Pages can't process forms, so this site uses email links. For a form, create one with a third-party service (Google Forms, Tally, Typeform, or a Formspree hosted page) and paste its public link into `formUrl`.

> 💡 Consider a dedicated business email address. Anything published on the web gets scraped by spammers.

### 5.8 Age notice, footer and legal text
- `ageGate`: wording, minimum age, exit URL, `storage: "local"` (remember for `rememberDays`) or `"session"` (ask again in every new browser session). `enabled: false` turns it off (not recommended).
- `footer`: tagline, disclaimer, age notice, copyright name and year (`"auto"` or e.g. `"2022–2026"`).
- `legal.privacy` / `legal.terms`: the pop-up texts. **These are placeholders, not legal advice.** Adapt them to your situation and jurisdiction.

### 5.9 Navigation menu
Menu items are in `index.html` (search for `nav__links`). If you hide a section, you can delete its `<li>` line there.

---

## 6. GitHub Pages deployment guide

Total time: about 15 minutes. You don't need to install anything; everything happens in the browser.

### Step 1: Create a GitHub account
1. Go to <https://github.com> → **Sign up**.
2. Choose a username. Your free address will be `https://USERNAME.github.io/`, so pick something brand-appropriate.
3. Verify your email address.

> 💡 GitHub's Terms of Service and Acceptable Use Policies apply to GitHub Pages. Keep the site to promotional, non-explicit material and link out to platforms for paid content, as this template is designed to do. Review GitHub's policies yourself before publishing.

### Step 2: Create a repository
1. Click the **+** icon (top-right) → **New repository**.
2. **Repository name**, choose one:
   - `USERNAME.github.io` (exactly your username). Your site will be at `https://USERNAME.github.io/`
   - any other name, e.g. `official-site`. Your site will be at `https://USERNAME.github.io/official-site/`
   - Both work with this template.
3. Set visibility to **Public**. GitHub Pages on free accounts requires a public repository.
4. Do **not** tick "Add a README" (the project already has one).
5. Click **Create repository**.

### Step 3: Upload the project files
1. On the new, empty repository page, click the link **"uploading an existing file"**.
2. Open your extracted `adult-creator-landing-page` folder, select **everything inside it** (`index.html`, `assets`, `404.html`, …), and drag it onto the GitHub page.
   - ⚠️ Upload the *contents*, not the outer folder itself. `index.html` must be at the top level of the repository.
3. **The hidden `.github` folder:** drag-and-drop often skips hidden folders. After uploading, check whether a `.github` folder is listed in the repository. If it's missing:
   1. Click **Add file → Create new file**.
   2. In the name box type exactly: `.github/workflows/deploy.yml` (the slashes create the folders).
   3. Open `.github/workflows/deploy.yml` from your computer in a text editor, copy all of it, and paste it into the big text area.
   4. Click **Commit changes…** → **Commit changes**.
   5. Repeat for `.github/scripts/check-site.cjs`.
4. Scroll down and click **Commit changes**.

> Alternative: use **GitHub Desktop** (<https://desktop.github.com>). Clone the repository, copy the files into the folder, then *Commit to main* → *Push origin*. It includes hidden files automatically.

### Step 4: Configure GitHub Pages
1. In the repository, click **Settings** (the gear tab, top row).
2. In the left sidebar, under *Code and automation*, click **Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.

### Step 5: Enable and run GitHub Actions deployment
1. Click the **Actions** tab (top row).
2. If you see a green button saying *"I understand my workflows, go ahead and enable them"*, click it.
3. In the left list click **Deploy to GitHub Pages** → **Run workflow** (right side) → **Run workflow**.
   (After this first time, it runs automatically whenever you change a file.)

### Step 6: Wait for deployment
- A yellow dot means it's running. A green ✔ means it's published (usually 1–2 minutes).
- A red ✖ means something failed. Click the run, open the failed step, and read the message. The **"Check site files"** step tells you exactly which image is missing or which line of `config.js` has a typo. See [Troubleshooting](#10-troubleshooting).

### Step 7: Visit your website
- Go to **Settings → Pages**. At the top you'll see *"Your site is live at …"*. Click **Visit site**.
- Or open the **Actions** run. The *deploy* job shows the URL.
- Then set your real address in three places so search engines and link previews use it (see [SEO](#9-seo--social-sharing)).

### Alternative: deploy from a branch (no Actions)
If you prefer not to use Actions: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**. The site works the same way (the included `.nojekyll` file makes GitHub publish files as-is). You lose the automatic pre-deploy check, and `README.md` will also be publicly reachable.

---

## 7. Custom domain & HTTPS

### Connect a custom domain
1. Buy a domain from any registrar (Namecheap, Cloudflare, Porkbun, Google/Squarespace…). Check that the registrar allows adult-oriented websites.
2. In GitHub: **Settings → Pages → Custom domain**, type `www.yourdomain.com`, and click **Save**. GitHub creates a `CNAME` file in your repository automatically.
   (With Actions deployment, the setting in the Pages screen is what counts. `CNAME.example` is only a reference.)
3. At your registrar's **DNS settings**, add:

   | Type | Host / Name | Value |
   |---|---|---|
   | `CNAME` | `www` | `USERNAME.github.io` |
   | `A` | `@` | `185.199.108.153` |
   | `A` | `@` | `185.199.109.153` |
   | `A` | `@` | `185.199.110.153` |
   | `A` | `@` | `185.199.111.153` |
   | `AAAA` (optional) | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |

4. DNS changes take from a few minutes up to 24 hours. GitHub shows *"DNS check successful"* when ready.
5. Recommended: verify the domain (account **Settings → Pages → Add a domain**) to prevent domain takeovers.

### Enable HTTPS
- `*.github.io` addresses always use HTTPS automatically.
- For a custom domain: once the DNS check succeeds, tick **Enforce HTTPS** in **Settings → Pages**. If it's greyed out, wait. GitHub is issuing a free certificate, which can take up to about an hour after DNS is working.

After switching domains, update `site.url` in `config.js`, the URLs in the `<head>` of `index.html`, `robots.txt` and `sitemap.xml`.

---

## 8. Updating the website later

**In the browser:**
1. Open the file on GitHub, e.g. `assets/js/config.js`.
2. Click the ✏️ pencil icon (*Edit this file*), make your change, and click **Commit changes**.
3. The site redeploys automatically within 1–2 minutes (watch the **Actions** tab).

**Replace or add an image:** open the folder (e.g. `assets/images/gallery`) → **Add file → Upload files** → drag the image → **Commit changes**. Uploading a file with the same name replaces it.

**Changes not showing?** Hard-refresh (Ctrl/Cmd + Shift + R) or try a private window. Browsers cache images and scripts.

---

## 9. SEO & social sharing

Search engines and social networks read the HTML *before* JavaScript runs, so set your real address in these places (replace `https://example.com/`):

| File | What to change |
|---|---|
| `assets/js/config.js` | `site.url`, `site.title`, `site.description` |
| `index.html` (`<head>`) | `<title>`, `description`, `canonical`, all `og:*` and `twitter:*` tags, JSON-LD block |
| `robots.txt` | the `Sitemap:` line |
| `sitemap.xml` | `<loc>` and `<lastmod>` |
| `site.webmanifest` | `name`, `short_name` |

- Project site example: `https://USERNAME.github.io/official-site/` (include the trailing slash).
- Open Graph images need full absolute URLs, e.g. `https://USERNAME.github.io/official-site/assets/images/social/og-image.jpg`.
- Test link previews with the Facebook Sharing Debugger or by pasting the link into Telegram or Discord.
- The page includes `rating` meta tags (`adult` and the RTA label) so filters and parental controls can classify the site correctly.
- Only publish information you're comfortable being public. Metadata never contains anything you didn't put in `config.js` or `index.html`.

---

## 10. Troubleshooting

| Problem | Likely cause & fix |
|---|---|
| **Images missing (broken icons)** | 1) File name case: `Photo.JPG` ≠ `photo.jpg` online. Rename files to lowercase and update `config.js`. 2) Path starts with `/`: remove it. 3) File not uploaded: check the folder on GitHub. The Actions *Check site files* step lists every missing file. |
| **Page has no styling / looks like plain text** | `assets/css` wasn't uploaded, or `index.html` isn't at the repository root (you uploaded the outer folder). Move files so `index.html` is top-level. |
| **Page is blank or sections are empty** | Syntax error in `config.js`, usually a missing comma or quote. Press **F12 → Console** to see the line, or check the failed Actions run. Undo your last edit if unsure. |
| **Works locally, broken on `username.github.io/repo/`** | Something uses an absolute path (`/assets/...`). All paths must be relative (`assets/...`). |
| **404 "There isn't a GitHub Pages site here"** | Pages not enabled yet (Settings → Pages → Source: GitHub Actions), the first deployment hasn't finished, or the repository is private on a free plan. Also check the URL. Project sites need `/repo-name/` at the end. |
| **404 for a specific page** | URLs are case-sensitive. Only `index.html` and `404.html` exist; everything else is a section on the same page (`#gallery` etc.). |
| **Actions run failed** | Click the red ✖ → failed step. *Check site files* gives a plain-English message. *Deploy* errors usually mean Settings → Pages → Source isn't set to **GitHub Actions**, or the `github-pages` environment has branch protection that excludes `main`. *Upload artifact* errors are rare; re-run the job. |
| **No "Deploy to GitHub Pages" workflow in Actions** | The hidden `.github` folder wasn't uploaded. See Step 3.3. |
| **Custom domain not working** | DNS can take up to 24 h. Check the records (Section 7) with <https://dnschecker.org>. Remove conflicting old A/CNAME records. The custom domain field in Settings → Pages must match exactly. |
| **"Enforce HTTPS" greyed out** | The certificate is still being issued. Wait up to an hour after the DNS check passes. Remove and re-add the domain if it stays stuck for 24 h. |
| **Age notice doesn't appear** | You already confirmed. It's remembered for 30 days. Click **Reset age notice** in the footer, use a private window, or clear site data. Also check `ageGate.enabled` is `true`. |
| **Age notice appears every visit** | Browser blocks storage (private mode, strict privacy settings) or `storage: "session"` is set. That's expected behaviour. |
| **Gallery images not loading** | Same causes as missing images. Also check that `thumb` paths point to the `thumbs/` folder and that each item line ends with `},`. Thumbnails load lazily as you scroll, which is normal. |
| **Video preview doesn't play** | Use MP4 (H.264/AAC). Very large files load slowly. GitHub rejects files over 100 MB. |
| **Old version still showing** | Browser cache: hard-refresh (Ctrl/Cmd + Shift + R). |
| **Hidden files missing after extracting on Mac/Windows** | Enable hidden files (see 4.1) so you can see `.github`. |

---

## 11. Privacy, security & legal notes

- **Browser storage:** the site stores only `acl-age-verified` (age-notice choice) and `acl-theme` (theme choice) in the visitor's own browser. No cookies, analytics or tracking, and nothing is sent anywhere. This is explained in the built-in privacy notice.
- **No credentials:** there are no API keys, passwords or tokens anywhere in the project, and none are needed.
- **Public files:** every file in the repository is publicly downloadable, even if it isn't linked. Never upload paid or private media. `.gitignore` excludes `private/` and `paid/` folders as a safety net.
- **External links** open in a new tab with `noopener noreferrer`, show the destination domain, and are labelled as external.
- **Age notice ≠ age verification.** The overlay is a self-declaration notice. It does not verify anyone's age and is not compliant with laws that require formal age verification (e.g. some US states, the UK Online Safety Act, and others). Hosting only non-explicit promotional material here and delivering explicit content through platforms that perform their own verification is the intended design. Get legal advice for your jurisdiction.
- **Record-keeping / 2257 and similar laws:** if you publish material that falls under such laws, you are responsible for compliance. This template provides no legal guarantee.

---

## 12. Limitations & external dependencies

**Limitations**
- The age notice needs JavaScript. Without JavaScript, the overlay stays visible and the page remains blurred, which fails safe.
- Contact uses `mailto:` links. Visitors without an email app configured can use the **Copy** button. Real forms require a third-party service.
- SEO tags in `index.html` must be edited by hand. `config.js` updates them in the browser, but crawlers mostly read the static HTML.
- Platform prices are static text. Keep them in sync with your platform pages.
- Fansly, ManyVids and LoyalFans have no freely licensed logo in Simple Icons, so they show a coloured monogram. Add your own SVG in `icons.js` if you have permission.
- The legal texts are templates, not legal advice.
- GitHub Pages limits: 1 GB published site size, 100 GB/month soft bandwidth, 100 MB per file.

**External dependencies**
- **Required:** none. All fonts, icons and scripts are bundled.
- **Hosting:** GitHub Pages (free) or any static host.
- **GitHub Actions** (free for public repositories) uses the official `actions/checkout`, `actions/configure-pages`, `actions/upload-pages-artifact` and `actions/deploy-pages`.
- **Optional:** a custom domain (paid, at any registrar), and a third-party form provider if you want a contact form.

---

## 13. Testing performed

These checks were actually run on this exact package before release:
- **Automated browser-environment test (jsdom)**, served over HTTP **from the domain root and from a `/repository-name/` subfolder** (simulating both GitHub Pages scenarios). All checks passed in both:
  - age notice shown on first visit, page inert behind it; ENTER hides it and stores the choice; "Reset age notice" clears it and shows it again
  - all sections render from `config.js` (7 categories, 6 gallery tiles + members card, 4 enabled platforms with the 2 disabled ones hidden, 6 social cards, 3 contact cards)
  - gallery filters; lightbox opens, ArrowRight navigates (counter "2 / 6"), Escape closes
  - theme toggle switches and persists; privacy dialog opens and closes
  - external links are HTTPS with `noopener`; no `<form>` elements; JSON-LD is valid
  - every referenced asset (CSS, JS, fonts, favicons, all images) returned HTTP 200 at both base paths
  - zero console errors or warnings
- `node --check` on all JavaScript files: OK.
- `deploy.yml` parsed as valid YAML.
- `check-site.cjs`: passes on the package, and correctly fails on a wrongly cased image path and on a config syntax error (negative tests).
- **Real headless Chromium** at 1440×900 (desktop) and 390×844 (mobile), served from `/repository-name/`: no console errors, no failed network requests, no horizontal overflow. Screenshots of the age gate, full page, light theme and lightbox were reviewed by eye.

**Not tested:** a live push to github.com (it needs a GitHub account), and Safari, Firefox or physical phones. The layout uses standard, widely supported CSS (grid, flexbox, custom properties, `color-mix()`, `backdrop-filter`). Please check it on your own phone after deploying.

---

## 14. Credits & license

- Code: MIT License (see `LICENSE`).
- Fonts: Cormorant Garamond and Manrope, SIL Open Font License 1.1.
- Icons: Lucide (ISC) and Simple Icons (CC0). Brand names and logos are trademarks of their respective owners; their use here doesn't imply endorsement.
- Placeholder photos: AI-generated, for demonstration only. Replace them with your own.
