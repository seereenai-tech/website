import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(process.env.SEEREEN_OUTPUT || ".next", "server", "app");
const read = (file) => readFileSync(join(root, file), "utf8");
const origin = new URL(process.env.SITE_URL || "https://seereenai.vercel.app")
  .origin;
const sitemap = read("sitemap.xml.body");
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
const paths = new Set(urls.map((url) => new URL(url).pathname));
const titles = new Set(),
  descriptions = new Set(),
  linked = new Set(["/"]);
assert.equal(paths.size, urls.length);
assert(paths.has("/"));
assert(read("robots.txt.body").includes("Sitemap: " + origin + "/sitemap.xml"));
const image = readFileSync(join(root, "opengraph-image.body"));
assert.equal(image.readUInt32BE(16), 1200);
assert.equal(image.readUInt32BE(20), 630);
for (const url of urls) {
  const { pathname } = new URL(url);
  assert.equal(url, origin + pathname);
  const html = read((pathname === "/" ? "index" : pathname.slice(1)) + ".html");
  const head = html.split("</head>")[0];
  const field = (key) =>
    head.match(
      new RegExp('<meta (?:property|name)="' + key + '" content="([^"]+)"'),
    )?.[1];
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  assert(title && field("description"), url);
  assert.equal(head.match(/rel="canonical"/g)?.length, 1, url);
  assert.equal(
    new URL(head.match(/rel="canonical" href="([^"]+)"/)[1]).href,
    url,
  );
  assert.equal(new URL(field("og:url")).href, url);
  assert(field("robots")?.startsWith("index, follow"), url);
  for (const net of ["og", "twitter"]) {
    assert.equal(field(net + ":title"), title, url);
    assert.equal(field(net + ":description"), field("description"), url);
    assert.equal(
      field(net + ":image")?.split("?")[0],
      origin + "/opengraph-image",
      url,
    );
  }
  titles.add(title);
  descriptions.add(field("description"));
  assert.equal(html.match(/<h1\b/g)?.length, 1, url);
  const graph = JSON.parse(
    html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1],
  )["@graph"];
  assert(
    graph.some((node) => node.url === url && node["@type"].endsWith("Page")),
    url,
  );
  if (pathname !== "/")
    assert(
      graph.some((node) => node["@type"] === "BreadcrumbList"),
      url,
    );
  if (pathname.startsWith("/services/"))
    assert(
      graph.some((node) => node["@type"] === "Service"),
      url,
    );
  for (const [, link] of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)) {
    assert(paths.has(link), url + " links to " + link);
    linked.add(link);
  }
}
assert.equal(titles.size, urls.length);
assert.equal(descriptions.size, urls.length);
assert.deepEqual(linked, paths);
console.log("SEO checks passed for " + urls.length + " pages on " + origin);
