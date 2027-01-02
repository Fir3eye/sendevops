# SenDevOps — Premium V2 Final

This is the complete buildless static website, matching the latest published SenDevOps preview. All live website files were copied unchanged from the deployed source commit `9bb1e8f5d3cce4576466b3f3808d5431d6480e1c`.

## Files
- `index.html` — page layout and two-step enquiry form
- `config.js` — business email, WhatsApp destination, 16 services, six packages, pricing, resume-based experience, projects and technology stack
- `script.js` — service rendering, filters, quotation review, edit flow, email and WhatsApp message composition, mobile navigation
- `assets/style.css` — responsive styling
- `assets/logo.svg` — SenDevOps logo

No build process, Node.js dependency, database, or server-side application is required. The website uses external Google Fonts with local font fallbacks.

## Local verification

From the extracted directory:

```bash
cd sendevops-service
python3 -m http.server 8080
```

Open `http://localhost:8080` and test the catalogue, service selection, review/edit flow, and contact links. Do not send a test enquiry unless you intend to.

## Deploy to your own server

1. Back up your existing document root or retain a separate release directory for rollback.
2. Upload the contents of `sendevops-service/` (not the parent folder) to the directory served by your current web server, keeping all files and the `assets/` folder together.
3. For Nginx, confirm the configured `root` points to the uploaded directory, `index index.html;` is configured, and the existing domain and HTTPS configuration remains intact.
4. If changing Nginx configuration, validate with `sudo nginx -t` before reloading with `sudo systemctl reload nginx`.
5. Smoke-test your actual HTTPS URL and review the email and WhatsApp handoff on desktop and mobile. Restore your backup if the server-specific deployment does not work as expected.

## Enquiry flow

Service selection → client details → quotation summary → edit or continue to email/WhatsApp. The direct email and WhatsApp links also remain available. The site does not send or store enquiries itself; it prepares the message for the client's email/WhatsApp application to send.

- All email enquiries use **support@sendevops.com**.
- The WhatsApp number is not displayed on the page. A working WhatsApp link necessarily contains the destination in the underlying link or client-side configuration; it is not a secret.
- The quotation summary shows indicative starting pricing, not a binding quote.

The review/edit flow and existing catalogue were browser-tested during the live preview update. The deployed source and this ZIP's active website files are byte-identical. Your own hosting environment still requires deployment smoke testing.

## Social media update
The contact area and footer include direct Instagram, YouTube and Facebook links that open in a new tab. No JavaScript or service catalogue changes were made. The three destinations are the exact URLs provided by the owner.
