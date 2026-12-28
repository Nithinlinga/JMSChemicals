// Run after next build. These checks use rendered HTML rather than the source config.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const origin = "https://jmschemicals.vercel.app";
const read = (name) => readFileSync(".next/server/app/" + name, "utf8");
const urls = [...read("sitemap.xml.body").matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
const titles = new Set();
const descriptions = new Set();

test("Sitemap includes the public services and excludes private tools", () => {
  assert.ok(read("robots.txt.body").includes("Sitemap: " + origin + "/sitemap.xml"));
  for (const path of ["/", "/chemicals", "/manpower", "/housekeeping", "/medical-uniforms", "/security", "/contact"]) {
    assert.ok(urls.includes(origin + path), path);
  }
  assert.ok(urls.every(url => !/^\/(api|quotation)(\/|$)/.test(new URL(url).pathname)));
});

for (const url of urls) {
  test(url, () => {
    const { pathname } = new URL(url);
    const html = read((pathname.slice(1) || "index") + ".html");
    assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).href, url);
    assert.match(html, /name="google-site-verification" content="[^"]+"/);
    assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/);
    assert.equal(html.match(/<h1[ >]/g)?.length, 1);
    const title = html.match(/<title>(.+?)<\/title>/)[1];
    const description = html.match(/name="description" content="([^"]+)"/)[1];
    assert.ok(!titles.has(title) && !descriptions.has(description));
    titles.add(title);
    descriptions.add(description);
    const nodes = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m => JSON.parse(m[1]));
    const business = nodes.find(node => node["@type"] === "LocalBusiness");
    assert.ok(business?.["@id"]);
    if (pathname === "/" || pathname === "/chemicals") assert.match(title, /JMS Chemicals/);
    if (pathname === "/") {
      const website = nodes.find(node => node["@type"] === "WebSite");
      assert.equal(website.publisher["@id"], business["@id"]);
      assert.equal(website.url, url);
      assert.match(html, /href="\/chemicals">JMS Chemicals<\/a>/);
    }
  });
}

test("Both Search Console owners have distinct tags on the home page", () => {
  const head = read("index.html").split("</head>")[0];
  const tags = [...head.matchAll(/name="google-site-verification" content="([^"]+)"/g)];
  assert.equal(new Set(tags.map(tag => tag[1])).size, 2);
});

test("Quotation tools remain linked, downloadable and excluded from indexing", () => {
  assert.match(read("index.html"), /href="\/quotation"/);
  for (const [name, other] of [
    ["quotation", "quotation/cleaning-chemicals"],
    ["quotation/cleaning-chemicals", "quotation"],
  ]) {
    const html = read(name + ".html");
    assert.match(html, /name="robots" content="noindex/);
    assert.ok(html.includes('href="/' + other + '"'));
    assert.match(html, /Download PDF/);
  }
});
