# Adityan Rai’s portfolio

Run `npm ci` and `npm run dev` to preview the site at http://localhost:3000.
Use `npm run lint` and `npm run build` before deploying.

## Search and sharing

The canonical URL, sitemap, robots file, structured data, and social previews
use `https://adityan.is-a.dev/` by default. If `NEXT_PUBLIC_SITE_URL` is set in
the deployment environment, it overrides that origin. Remove any outdated value
or set it to the public domain before deploying.

The homepage is the only indexable page. The sitemap includes each project’s
`mainImage` from `app/data/portfolioData.js` automatically at build time.
Section links and the `/resume` redirect don't need separate entries.

After deployment, verify the site in [Google Search Console](https://search.google.com/search-console),
submit `https://adityan.is-a.dev/sitemap.xml` and use URL Inspection to check the homepage.

## Updating the resume

The Resume link and the shareable path `/resume` always use the same destination.

- **Hosted PDF** — Set `RESUME_URL` to a publicly accessible HTTPS link in the
  hosting project's environment variables and redeploy. To test locally, set it in
  `.env.local` and restart the dev server. If your file host supports replacing
  the PDF at the same link, future edits need no change to the portfolio or redeploy.
  Test the link while signed out.
- **Bundled PDF** — Leave `RESUME_URL` unset. Replace `public/resume-01.pdf` with
  a new PDF under the same name, commit it and redeploy. This preserves existing
  direct PDF links as well as `/resume`. The bundled PDF remains public even
  when the hosted link is enabled.

The route uses a temporary redirect. Missing or malformed URLs and non-HTTPS
links fall back to the bundled PDF. The portfolio text is maintained separately
in `app/data/portfolioData.js`, `app/components/Skills.js` and `app/page.js`.

## LeetCode activity

The page reads the lifetime solved-problem count from the public LeetCode
profile for `adityan05`. Active days and cell intensity come from the submission
calendar for the 365 UTC dates shown under the grid. Hover, tap or use the
arrow keys to see daily submissions. Multiple attempts at one problem count
separately. After six hours, the next page request starts a background refresh.
Subsequent page loads receive the refreshed data. If LeetCode is unavailable,
`app/data/leetcode-snapshot.json` provides a dated copy of the public counts.

## Assets

To add an icon, update `scripts/build-icons.mjs` and run `node scripts/build-icons.mjs`.
Include the regenerated `app/icons.svg` in the same commit.

- [Open in Brave screenshot](https://github.com/Adityan05/open-in-brave/blob/main/docs/screenshots/08-open-link.png)
- [OSO logo](https://www.osoindia.in/favicon.png)
- [Codex icon from LobeHub](https://github.com/lobehub/lobe-icons) under the [MIT license](public/codex-license.txt)
