# FAQ

### How do I change the content?
Edit the Markdown files in `content/pages` for static pages or `content/blog` for blog posts. Refresh the page to see updates.

### Do I need Node or a framework?
No. The only tooling is a static server so the browser can fetch Markdown files. Python, Ruby, or any tiny HTTP server works.

### How do I add a blog post?
Create a new `your-post.md` file in `content/blog` and add an entry to `content/blog/manifest.json` with the slug, title, and date.

### How do I deploy?
Any static host works: GitHub Pages, Netlify, Vercel static export, Cloudflare Pages, or an S3 bucket.

