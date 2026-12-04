# Bailani email signatures

## HTML files

### Colour-lockup variants
- `helen-bailanis-brown-brand-lockup.html` — colour logo, full wordmark, and tagline above Helen’s details
- `hera-stavrinos-brand-lockup.html` — the same colour lockup above Hera’s details

### Reversed-navy variants
- `hera-stavrinos-reversed-navy.html` — white logo, full wordmark, and tagline on Deep Navy Blue above Hera’s details
- `helen-bailanis-brown-reversed-navy.html` — the same reversed-navy treatment above Helen’s details

### Classic light variants
- `helen-bailanis-brown.html`
- `hera-stavrinos.html`

Both classic variants place the complete logo lockup in a full-width footer, avoiding the cramped former right-hand column.

## Image assets
Stored in the requested public GitHub folder:
- `../email-assets/bailani-logo.png` — original supplied colour Bailani symbol, copied verbatim
- `../email-assets/bailani-white-logo.png` — original supplied white Bailani symbol, copied verbatim
- `../email-assets/helen-portrait.png` — 240 × 240 email-ready portrait
- `../email-assets/hera-portrait.png` — 240 × 240 email-ready portrait

The standalone HTML files are preview templates with root-relative `/email-assets/...` image paths. The showcase exports replace every image path with the raw GitHub folder, preserving each filename:

- https://raw.githubusercontent.com/unbranded-software/bailani-design-system/main/public/email-assets/bailani-logo.png
- https://raw.githubusercontent.com/unbranded-software/bailani-design-system/main/public/email-assets/bailani-white-logo.png
- https://raw.githubusercontent.com/unbranded-software/bailani-design-system/main/public/email-assets/helen-portrait.png
- https://raw.githubusercontent.com/unbranded-software/bailani-design-system/main/public/email-assets/hera-portrait.png

These links return “404: Not Found” while the repository is private. Make the repository public (GitHub → Settings → Danger Zone → Change visibility), then use **Check images** in the showcase to confirm all four load. Another public HTTPS image folder can be entered instead.

**Copy signature HTML** and **Download snippet** provide small responsive and dark-mode `<style>` blocks followed by the outer `<table>` and its contents, including inline styles and absolute image URLs; this is the correct code for an HTML-aware signature editor. Do not include doctype, html, head, or body tags. **Copy for Gmail / Outlook** copies formatted HTML for pasting into a visual signature editor; do not paste source code there. **Download full HTML** is available for opening in a browser and copying the rendered signature as a fallback. Send a test email and check all images as a recipient.

## Responsive sizing

Showcase previews use the available container width and automatically adjust their height, with no horizontal scrolling. At widths up to 520px, the exported signatures stack the symbol, portrait, and details into a readable single-column layout. The showcase's main content scrolls inside the viewport while the surrounding navigation and page background remain fixed.

## Light and dark modes

Showcase previews follow the design-system theme toggle. The exported HTML also includes `prefers-color-scheme` rules for email apps that preserve style blocks: light signatures use dark navy surfaces and swap the colour symbol for the original white artwork, while the reversed signature adopts a deeper navy surface. Email apps that strip style blocks retain the readable light presentation. Test the received message in each email app you use; dark-mode rendering is controlled by the email client.

No telephone number, email address, postal address, or website link has been invented. Those can be added when supplied.
