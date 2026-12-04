# Bailani email signatures

## HTML files
- `helen-bailanis-brown.html`
- `hera-stavrinos.html`

## Image assets
Stored in the requested public GitHub folder:
- `../email-assets/bailani-logo.png` — original supplied Bailani symbol, copied verbatim
- `../email-assets/helen-portrait.png` — 240 × 240 email-ready portrait
- `../email-assets/hera-portrait.png` — 240 × 240 email-ready portrait

The standalone HTML files use root-relative `/email-assets/...` image paths so they render correctly in the design-system preview. Email recipients cannot resolve root-relative paths. The showcase's **Copy HTML** and **Download HTML** actions automatically convert them to absolute URLs using the current site origin.

Publish the site before copying or downloading signatures for external email. If using the standalone source directly, replace every `/email-assets/` prefix with `https://YOUR-PUBLIC-DOMAIN/email-assets/`.

To install, open the relevant HTML file in a browser, select the rendered signature, copy it, and paste it into the email client's signature editor. For an HTML-aware editor, copy the `<table>` element and its contents from the generated source.

No telephone number, email address, postal address, or website link has been invented. Those can be added when supplied.
