# About Vibe

Vibe is a lightweight starter for launching a landing page and blog without complex tooling. Everything is plain HTML/CSS with small JavaScript helpers to render Markdown.

## Goals

- Keep the stack small and portable
- Make content edits simple for non-engineers
- Deploy anywhere static files are accepted

## How it works

- Each page pulls Markdown from `content/pages`.
- Blog posts live in `content/blog` and are listed via a tiny manifest file.
- JavaScript fetches the Markdown and renders it with the `marked` library loaded from a CDN.

