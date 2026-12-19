import assert from "node:assert/strict";

const base = new URL(process.env.TEST_URL || "http://127.0.0.1:3000");
assert.ok(["localhost", "127.0.0.1"].includes(base.hostname), "Use a local production server");

const pages = new Map();
const sitemap = await fetch(new URL("/sitemap.xml", base));
assert.equal(sitemap.status, 200);
for (const [, url] of (await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const path = new URL(url).pathname;
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  const html = await response.text();
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, path);
  assert.ok(html.includes('rel="canonical"'), path);
  pages.set(path, html);
}

for (const path of ["/", "/about", "/projects", "/contact", "/skills", "/experience"]) {
  assert.ok(pages.has(path), path + " missing from sitemap");
}
for (const [path, html] of pages) {
  for (const [, href] of html.matchAll(/<a\s[^>]*?href="([^"]*)"/g)) {
    assert.ok(href && href !== "#", "Empty link on " + path);
    const link = new URL(href, new URL(path, base));
    if (link.origin !== base.origin || link.pathname === "/resume.pdf") continue;
    assert.ok(pages.has(link.pathname), "Unknown internal link " + href);
    if (link.hash) assert.ok(pages.get(link.pathname).includes('id="' + link.hash.slice(1) + '"'), href);
  }
}

const pdf = await fetch(new URL("/resume.pdf", base));
assert.equal(pdf.status, 200);
assert.equal(Buffer.from(await pdf.arrayBuffer()).subarray(0, 5).toString(), "%PDF-");
assert.match(pages.get("/"), /More about me/);
assert.doesNotMatch(pages.get("/"), /Academic Background/);
assert.match(pages.get("/about"), /Academic Background/);
assert.equal((await fetch(new URL("/projects/nonexistent-project", base))).status, 404);
for (const path of ["/robots.txt", "/opengraph-image", "/favicon.ico"]) {
  assert.equal((await fetch(new URL(path, base))).status, 200, path);
}
console.log("Passed", pages.size, "pages, internal links, resume, metadata and 404 checks.");
