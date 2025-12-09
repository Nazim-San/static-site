(() => {
  const markdownArea = document.getElementById("markdown");
  const listArea = document.getElementById("blog-list");

  async function fetchText(path) {
    // Browsers block fetch() for local file:// without a server.
    if (location.protocol === "file:") {
      throw new Error(
        "This page is opened from your file system. Please run a local server (e.g., python -m http.server 8000) and open http://localhost:8000."
      );
    }

    const res = await fetch(path);
    if (!res.ok) throw new Error(`Unable to load ${path}: ${res.statusText}`);
    return res.text();
  }

  async function renderMarkdown(path) {
    if (!markdownArea) return;
    markdownArea.innerHTML = "Loading...";
    try {
      const raw = await fetchText(path);
      markdownArea.innerHTML = marked.parse(raw);
    } catch (err) {
      markdownArea.innerHTML = `<p style="color:red">Error: ${err.message}</p>`;
    }
  }

  function getQueryParam(key) {
    const params = new URLSearchParams(window.location.search);
    return params.get(key);
  }

  async function renderBlogList() {
    if (!listArea) return;
    listArea.innerHTML = "Loading...";
    try {
      const manifest = await fetchText("content/blog/manifest.json");
      const posts = JSON.parse(manifest);
      listArea.innerHTML = posts
        .map(
          (post) =>
            `<li><a href="post.html?slug=${post.slug}">${post.title}</a><div>${post.date}</div></li>`
        )
        .join("");
    } catch (err) {
      listArea.innerHTML = `<p style="color:red">Error: ${err.message}</p>`;
    }
  }

  async function renderBlogPost() {
    const slug = getQueryParam("slug");
    if (!slug) return;
    await renderMarkdown(`content/blog/${slug}.md`);
  }

  function init() {
    const page = document.body.dataset.page;
    if (!page) return;

    const pageMap = {
      home: () => renderMarkdown("content/pages/home.md"),
      about: () => renderMarkdown("content/pages/about.md"),
      faq: () => renderMarkdown("content/pages/faq.md"),
      blog: () => renderBlogList(),
      post: () => renderBlogPost()
    };

    const action = pageMap[page];
    if (action) action();
  }

  document.addEventListener("DOMContentLoaded", init);
})();

