/** Raw GitHub folder for the email images. It only works for recipients when the repository is public. */
export const githubRawImageFolder =
  "https://raw.githubusercontent.com/unbranded-software/bailani-design-system/main/public/email-assets";

export const emailImageFilenames = ["bailani-logo.png", "bailani-white-logo.png", "helen-portrait.png", "hera-portrait.png"] as const;

/** Reject image folders that are known to require an editor session. */
export function publicImageFolder(value: string): string | null {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) return null;
    if (url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname === "github.com" || url.hostname.startsWith("id-preview--")) return null;
    return url.href.replace(/\/$/, "");
  } catch {
    return null;
  }
}

const responsiveStylePattern = /<style data-signature-responsive>[\s\S]*?<\/style>/;
const darkStylePattern = /<style data-signature-dark-mode>[\s\S]*?<\/style>/;
const darkRulesPattern = /\/\* DARK MODE START \*\/([\s\S]*?)\/\* DARK MODE END \*\//;

/** Force the preview to follow the showcase toggle rather than the operating system. */
export function signaturePreviewDocument(source: string, dark: boolean) {
  const preview = source.replace(darkStylePattern, "");
  if (!dark) return preview;
  const rules = source.match(darkRulesPattern)?.[1]?.trim();
  return rules ? preview.replace("</head>", `<style>${rules}</style></head>`) : preview;
}

export function signatureExport(source: string, folder: string) {
  const base = publicImageFolder(folder);
  if (!base) throw new Error("A public HTTPS image folder is required.");
  const document = source.replaceAll('src="/email-assets/', `src="${base}/`);
  const start = document.indexOf('<table');
  const end = document.lastIndexOf('</table>');
  if (start < 0 || end < start) throw new Error("The signature table is missing.");
  const responsiveStyle = document.match(responsiveStylePattern)?.[0] ?? "";
  const darkStyle = document.match(darkStylePattern)?.[0] ?? "";
  return { document, snippet: `${responsiveStyle}${darkStyle}${document.slice(start, end + '</table>'.length)}` };
}
