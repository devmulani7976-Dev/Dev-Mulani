# Dev Mulani – Personal Branding Website

A responsive, SEO-optimized, zero-build multi-page website for **Dev Mulani – AI Digital Marketing Expert in Jaipur, Rajasthan, India**.

## Pages
- `/` — `index.html` (Home)
- `/about-us/` — `about-us/index.html` (About Us)
- `/services/` — `services/index.html` (Services)
- `/contact-us/` — `contact-us/index.html` (Contact Us)

## Structure
- `assets/css/styles.css` — Shared design token system, responsive grids, navigation, cards, forms, footer, and floating WhatsApp button.
- `assets/js/main.js` — Sticky header scroll state, accessible mobile drawer (keyboard trap + `Escape`), portfolio category filtering, subtle scroll reveals, URL service pre-selection, and working FormSubmit.co enquiry form with WhatsApp/email fallback.
- `assets/images/favicon.svg` — Gradient "DM" monogram favicon.
- `robots.txt` & `sitemap.xml` — Search engine crawling and sitemap files.

## Before Publishing Checklist
1. **Add your real portrait photo**: Save your portrait to `assets/images/dev-mulani-portrait.jpg` (recommended 4:5 aspect ratio, e.g., 800×1000 px), then uncomment the `<img>` tag and remove `.portrait-placeholder` inside `index.html` and `about-us/index.html`.
2. **Update your live domain**: Replace `https://devmulani7976-dev.github.io/Dev-Mulani` in canonical links, Open Graph tags, JSON-LD structured data, `robots.txt`, and `sitemap.xml` with your actual domain.
3. **Activate the Contact Form**: The enquiry form posts to `https://formsubmit.co/ajax/devmulani7976@gmail.com`. After publishing, submit one test enquiry — FormSubmit will send a one-time confirmation email to `devmulani7976@gmail.com`. Click confirm once and all future enquiries will arrive directly in your inbox.
4. **Add verified case studies & credentials**: Replace the clearly labeled editable slots in the Home Portfolio section and About Certifications section with verified screenshots, project objectives, outcomes, and confirmed certifications.

## Hosting
Deploy directly to Netlify, Vercel, GitHub Pages, Cloudflare Pages, or any standard web host by uploading the project folder — no build step required.
