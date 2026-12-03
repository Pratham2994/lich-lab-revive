const test = require("node:test");
const assert = require("node:assert");
const { findUrls, isUrl, strictUrls } = require("../index.js");

test("finds every URL in text", () => {
  assert.deepStrictEqual(findUrls("See https://example.com/a and http://test.org/b?c=1 now"), [
    "https://example.com/a",
    "http://test.org/b?c=1",
  ]);
});

test("finds bare domains when not strict", () => {
  assert.ok(findUrls("visit example.com today").includes("example.com"));
});

test("strict mode wants a protocol", () => {
  assert.deepStrictEqual(strictUrls("example.com and https://ok.io"), ["https://ok.io"]);
});

test("exact match accepts one URL and rejects text around it", () => {
  assert.strictEqual(isUrl("https://example.com/path"), true);
  assert.strictEqual(isUrl("go to https://example.com"), false);
  assert.strictEqual(isUrl("not a url"), false);
});

test("handles ports, paths and fragments", () => {
  assert.deepStrictEqual(findUrls("http://localhost:3000/x#top"), ["http://localhost:3000/x#top"]);
});
