import { test } from "node:test";
import assert from "node:assert/strict";
import { githubRawImageFolder, publicImageFolder, signatureExport, signaturePreviewDocument } from "./emailSignatureExport";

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
test("the default export folder is the raw GitHub email-assets folder", () => {
  assert.equal(publicImageFolder(githubRawImageFolder), "https://raw.githubusercontent.com/unbranded-software/bailani-design-system/main/public/email-assets");
  const result = signatureExport('<table><img src="/email-assets/hera-portrait.png"></table>', githubRawImageFolder);
  assert.equal(result.snippet, '<table><img src="https://raw.githubusercontent.com/unbranded-software/bailani-design-system/main/public/email-assets/hera-portrait.png"></table>');
});

const themedSource = '<html><head><style data-signature-responsive>@media (max-width:520px) {.email-brand { font-size:24px; }}</style><style data-signature-dark-mode>@media (prefers-color-scheme: dark) {/* DARK MODE START */.email-page { background:#0b1c33 !important; }/* DARK MODE END */}</style></head><body class="email-page"><table class="email-signature"><tr><td>Signature</td></tr></table></body></html>';

test("the snippet keeps responsive and dark-mode CSS without document chrome", () => {
  const result = signatureExport(themedSource, "https://example.com/email-assets");
  assert.ok(result.snippet.startsWith("<style data-signature-responsive>"));
  assert.ok(result.snippet.includes("<style data-signature-dark-mode>"));
  assert.ok(result.snippet.includes("max-width:520px"));
  assert.ok(result.snippet.includes("prefers-color-scheme: dark"));
  assert.ok(result.snippet.endsWith("</table>"));
  assert.equal(result.snippet.includes("<html"), false);
  assert.equal(result.snippet.includes("<body"), false);
});

test("preview themes follow the showcase toggle instead of the operating system", () => {
  const light = signaturePreviewDocument(themedSource, false);
  const dark = signaturePreviewDocument(themedSource, true);
  assert.equal(light.includes("data-signature-dark-mode"), false);
  assert.equal(light.includes(".email-page {"), false);
  assert.equal(dark.includes("prefers-color-scheme"), false);
  assert.ok(dark.includes("<style>.email-page { background:#0b1c33 !important; }</style>"));
});
