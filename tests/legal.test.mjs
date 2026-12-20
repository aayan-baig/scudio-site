import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import content from "../app/lib/legal-content.json" with { type: "json" };

const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#x27;",
})[character]);

for (const [name, version] of [["privacy", content.versions.privacyVersion], ["terms", content.versions.termsVersion]]) {
  test(`published ${name} renders the complete versioned document and canonical navigation`, () => {
    const document = content[name];
    assert.equal(document.status, "ready");
    assert.deepEqual(document.blockers, []);
    assert.equal(document.effectiveDate, version);
    assert.equal(new Date(`${document.updated} UTC`).toISOString().slice(0, 10), version);
    assert.equal(content.urls[name], `https://www.scudio.org/${name}`);
    const html = readFileSync(new URL(`../.next/server/app/${name}.html`, import.meta.url), "utf8");
    const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
    assert.ok(main, "Legal content must be rendered on the server");
    assert.ok(html.includes(`rel="canonical" href="${content.urls[name]}"`));
    assert.ok(main.includes(escapeHtml(document.title)));
    assert.ok(main.includes(`datetime="${version}"`) || main.includes(`dateTime="${version}"`));
    for (const section of document.sections) {
      assert.ok(main.includes(`href="#${section.id}"`), `Missing contents link: ${section.id}`);
      assert.equal(main.split(`id="${section.id}"`).length - 1, 1);
      for (const paragraph of section.paragraphs) {
        assert.ok(main.includes(escapeHtml(paragraph)), `Missing paragraph in ${section.id}`);
      }
    }
    assert.ok(main.includes(`href="${content.urls.deletion}"`));
    assert.ok(main.includes(`href="mailto:${document.privacyContact}"`));
    const other = name === "privacy" ? "terms" : "privacy";
    assert.ok(main.includes(`href="/${other}"`));
    assert.ok(html.includes(`href="/${name}" aria-current="page"`) || html.includes(`aria-current="page" href="/${name}"`));
  });
}
