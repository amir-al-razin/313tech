# 313tech.org

Static site: no build step. Pages:

| Path | Page |
| --- | --- |
| `/` | 313 Tech |
| `/ismah/` | Ismah |
| `/ismah/privacy/` | Ismah privacy policy (the URL given to Google Play and linked from the app) |
| `/support/` | Ways to support |

Preview locally: `python3 -m http.server 8080 -d website`, then open http://localhost:8080.

## Publish (free)

**Cloudflare Pages** or **GitHub Pages** both work. Point them at the `website/` folder.

- GitHub Pages: push this folder to a repo (or a `gh-pages` branch), enable Pages, then add the
  custom domain `313tech.org` in the repo's Pages settings (it creates a `CNAME` file).
- The app links to `https://313tech.org/ismah/` and `https://313tech.org/ismah/privacy/`, so the
  site must be served at the domain root.

## Before publishing

- Payment details for "Contribute with your wealth" go in `support/index.html` (marked with a comment).
- Fonts load from Google Fonts; everything else is local.
