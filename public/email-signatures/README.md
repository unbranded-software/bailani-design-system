# Bailani email signatures

## HTML files

### Brand-lockup variants
- `helen-bailanis-brown-brand-lockup.html` — colour logo, full wordmark, and tagline above Helen’s details
- `hera-stavrinos-reversed-navy.html` — white logo, full wordmark, and tagline on Deep Navy Blue above Hera’s details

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

The standalone HTML files use root-relative `/email-assets/...` image paths so they render correctly in the design-system preview. Email recipients cannot resolve root-relative paths. The showcase's **Copy HTML** and **Download HTML** actions automatically convert them to absolute URLs using the current site origin.

Publish the website before copying or downloading signatures for external email. This website deployment is separate from releasing the design system for attachment to other Lovable projects. If using the standalone source directly, replace every `/email-assets/` prefix with `https://YOUR-PUBLIC-DOMAIN/email-assets/`.

To install, open the relevant HTML file in a browser, select the rendered signature, copy it, and paste it into the email client's signature editor. For an HTML-aware editor, copy the `<table>` element and its contents from the generated source.

No telephone number, email address, postal address, or website link has been invented. Those can be added when supplied.
