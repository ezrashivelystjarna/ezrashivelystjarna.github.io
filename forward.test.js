// Run: node --test
const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const { forward } = require("./forward.js");
const G = "https://gittrim.tools.ezrashively.com/", MAIN = "https://ezrashively.com/";
const cases = [
  ["/GitTrim/", "", "", G],
  ["/GitTrim", "", "", G],
  ["/gittrim/index.html", "?a=1&b=%20x", "#part", G + "index.html?a=1&b=%20x#part"],
  ["/GitTrim//evil.example/x", "", "", G + "evil.example/x"],
  ["/GitTrimmer/", "?a=1", "#x", MAIN],
  ["/constructor/", "", "", MAIN],
  ["/__proto__/", "", "", MAIN],
  ["//evil.example/", "", "", MAIN],
  ["/", "", "", MAIN],
];
for (const [path, search, hash, want] of cases)
  test(path + search + hash, () => assert.equal(forward(path, search, hash), want));
test("index.html is the same as 404.html", () =>
  assert.equal(fs.readFileSync("index.html", "utf8"), fs.readFileSync("404.html", "utf8")));
