# G&G PROPERTIES Website

Responsive static website for G&G PROPERTIES, a sister company of G&G INFRASTRUCTURE, focused on industrial property rentals and leasing in Chakan, Pune.

## Included
- `index.html` — Home page
- `properties.html` — Property categories and requirement CTA
- `about.html` — Company overview
- `contact.html` — Property enquiry form
- `assets/style.css` — Responsive corporate styling
- `assets/script.js` — Mobile navigation and enquiry form behaviour
- `assets/config.js` — Contact settings to configure before launch

## Important: configure contact details
Open `assets/config.js` and replace:
- `REPLACE_WITH_COMPANY_EMAIL` with the official G&G PROPERTIES enquiry email.
- `ADD_COMPANY_PHONE` with the official phone number.
- Add WhatsApp number in international digits-only format if desired.

The enquiry form currently prepares an email using the visitor's email application (`mailto:`). It does not save submissions to a database. For reliable lead capture, connect a form backend or database before running advertising campaigns.

## Property listings
No property addresses, sizes, prices, availability or photographs have been invented. Add verified property listings only after confirming details and permission from the property owner. The current website invites prospects to submit requirements.

## Preview locally
Open `index.html` in a browser. Internet is needed for Google Fonts and remote Unsplash photos.

## Publish using GitHub Pages
1. Create a new GitHub repository, e.g. `gg-properties-website`.
2. Upload all files and folders in this package (not just the ZIP).
3. In repository Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`.
4. Add your purchased domain later in GitHub Pages and configure DNS with your domain registrar.
5. Enable HTTPS after DNS verification.

## Before launch checklist
- Confirm official email, phone and WhatsApp details.
- Replace stock photos with genuine property photographs.
- Add verified listings, specifications and availability.
- Add a privacy notice and configure a secure enquiry form backend.
- Verify business name, legal details and claims before publishing.
