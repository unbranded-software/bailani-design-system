import { test } from "node:test";
import assert from "node:assert/strict";
import { publicImageFolder, signatureExport } from "./emailSignatureExport";

test("private GitHub pages and session-gated previews are not image folders", () => {
  assert.equal(publicImageFolder("https://github.com/unbranded-software/bailani-design-system/tree/main/public/email-assets"), null);
  assert.equal(publicImageFolder("https://id-preview--406952b7-6c67-4d29-92bb-45c047e2f243.lovable.app/email-assets"), null);
});

test("email image URLs require HTTPS and cannot contain credentials", () => {
  assert.equal(publicImageFolder("http://example.com/email-assets"), null);
  assert.equal(publicImageFolder("https://user:secret@example.com/email-assets"), null);
  assert.equal(publicImageFolder("https://example.com/email-assets/"), "https://example.com/email-assets");
});

test("export resolves each original image filename against the chosen folder", () => {
  const source = '<html><body><table><img src="/email-assets/helen-portrait.png"><table><img src="/email-assets/bailani-logo.png"></table></table></body></html>';
  const result = signatureExport(source, "https://example.com/email-assets");
  assert.deepEqual([...result.snippet.matchAll(/src="([^"]+)"/g)].map(match => match[1]), ["https://example.com/email-assets/helen-portrait.png", "https://example.com/email-assets/bailani-logo.png"]);
  assert.equal(result.snippet, result.document.slice(result.document.indexOf("<table"), result.document.lastIndexOf("</table>") + 8));
});