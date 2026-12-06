import test from "node:test";
import assert from "node:assert/strict";
import { cleanText, cleanUrl } from "../src/clean.js";

test("removes utm parameters without regard to case", () => {
  assert.equal(cleanUrl("https://example.com/story?utm_source=mail&utm_Medium=email&id=7"), "https://example.com/story?id=7");
});

test("removes common click identifiers", () => {
  assert.equal(cleanUrl("https://example.com/?fbclid=abc&gclid=xyz&keep=yes"), "https://example.com/?keep=yes");
});

test("keeps functional query parameters and URL fragments", () => {
  assert.equal(cleanUrl("https://example.com/search?q=books&page=2#results"), "https://example.com/search?q=books&page=2#results");
});

test("leaves non-web and invalid strings alone", () => {
  assert.equal(cleanUrl("mailto:hello@example.com?utm_source=mail"), "mailto:hello@example.com?utm_source=mail");
  assert.equal(cleanUrl("not a url?utm_source=mail"), "not a url?utm_source=mail");
});

test("cleans links inside text and preserves surrounding punctuation", () => {
  assert.equal(
    cleanText("Read this (https://example.com/?utm_source=chat&id=2). Thanks!"),
    "Read this (https://example.com/?id=2). Thanks!"
  );
});

test("cleans multiple links in the same text", () => {
  assert.equal(
    cleanText("https://a.example/?utm_campaign=x and https://b.example/?fbclid=y"),
    "https://a.example/ and https://b.example/"
  );
});

test("preserves balanced parentheses that are part of a URL", () => {
  assert.equal(cleanText("https://example.com/wiki/Some_(topic)"), "https://example.com/wiki/Some_(topic)");
});

test("does not consume punctuation after a URL", () => {
  assert.equal(cleanText("See https://example.com/path)."), "See https://example.com/path).");
});
