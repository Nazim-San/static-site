# Vibe Static Site

Plain HTML/CSS with a tiny bit of JavaScript to render Markdown pages and blog posts. No frameworks or bundlers.

## Quick start

1. Serve the folder locally so the browser can fetch Markdown files (opening via file:// will show “Failed to fetch”):
   - Python: `python -m http.server 8000`
   - Ruby: `ruby -run -e httpd . -p 8000`
2. Open `http://localhost:8000`.
3. Edit Markdown in `content/pages` and `content/blog`. Refresh to see changes.

## Structure

- `index.html`, `about.html`, `faq.html`, `blog.html`, `post.html` — static pages
- `css/styles.css` — basic styling
- `js/main.js` — fetches Markdown and renders with the `marked` CDN script
- `content/pages/*.md` — landing/About/FAQ content
- `content/blog/*.md` + `content/blog/manifest.json` — blog posts and listing data

## Add a blog post

1. Create `content/blog/my-post.md`.
2. Add an entry to `content/blog/manifest.json`:
   ```json
   { "slug": "my-post", "title": "My Post", "date": "2025-12-09" }
   ```
3. Visit `post.html?slug=my-post`.

## Deploy

Everything is static. Deploy to any static host (GitHub Pages, Netlify, Vercel static, Cloudflare Pages, S3, etc.).

