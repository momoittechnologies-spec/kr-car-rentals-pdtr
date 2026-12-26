<p align="center">
  <a href="https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/">
    <img src="public/kr-brand.svg" width="150" alt="KR Car Rentals monogram">
  </a>
</p>

<h1 align="center">KR Car Rentals Proddatur</h1>

<p align="center">
  A responsive, conversion-focused car and group travel rental website.<br>
  Designed and developed by <a href="https://www.momoittechnologies.com/">MOMO IT TECHNOLOGIES</a>.
</p>

<p align="center">
  <a href="https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/">Live website</a> ·
  <a href="https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/#fleet">Rental services</a> ·
  <a href="https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/contact/">Contact & directions</a>
</p>

---

## Project overview

KR Car Rentals Proddatur is a 24/7 vehicle rental service based on Korrapadu Road, APHB Colony, Proddatur, Andhra Pradesh, India. The website helps customers explore rental options, plan local and outstation journeys, and request availability and a personalised quote directly through WhatsApp.

The experience combines pure-red branding, modern typography, responsive navigation and an app-inspired mobile booking flow.

### Rental services

| Service | Description |
| --- | --- |
| [Self-drive cars](https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/self-drive-car-rental-proddatur/) | **Primary service:** 5-seater and 7-seater self-drive car enquiries. |
| [Cars with driver](https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/car-with-driver-proddatur/) | 5-seater and 7-seater chauffeur-driven car enquiries for local and outstation journeys. |
| [12-seater Tempo Traveller](https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/tempo-traveller-rental-proddatur/) | 12-seater category for group travel, family trips, tours and events. |
| [Mini buses](https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/mini-bus-rental-proddatur/) | Group travel enquiries for larger gatherings and organised trips. |

## Key features

- **Mobile-first experience** — responsive layouts, floating mobile navigation dock and a prominent booking action.
- **Brand identity** — KR monogram, animated page loader, pure-red colour palette and self-hosted Manrope and DM Sans fonts.
- **Booking enquiries** — required rental-type selection (no assumed default), dependent seating choices (5-, 7- or 12-seater), pickup location, destination, dates, passenger details, required customer name and validated mobile number formatted into a branded, mobile-readable WhatsApp message with a welcome greeting, cross-platform-safe text styling and concise section headings, customer, rental and journey details, contact information and a courteous closing. The website does not store booking details.
- **Local discovery** — service-specific landing pages, a dedicated route guide with real, credited photographs of nearby destinations, pilgrimage sites and outstation / interstate cities, FAQs, Google review highlights and an embedded Google Maps contact page.
- **Search readiness** — unique page metadata, canonical URLs, Open Graph tags, business and service JSON-LD, XML sitemap and robots.txt.
- **Lightweight delivery** — static HTML, CSS and JavaScript, optimised WebP photography, licensed local destination photographs, an authentic KR Tempo Traveller photograph and a web app manifest.

Destination photography is sourced from Wikimedia Commons under individual Creative Commons licences and public-domain dedications. See the [nearby destination](https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/routes-from-proddatur/#destination-photo-credits), [pilgrimage](https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/routes-from-proddatur/#pilgrimage-photo-credits) and [outstation](https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/routes-from-proddatur/#outstation-photo-credits) photo credits for authors, original files and reuse terms.

## Technology stack

| Layer | Technology |
| --- | --- |
| Front end | Semantic HTML5, CSS3, vanilla JavaScript |
| Typography | Manrope and DM Sans, self-hosted |
| Media | WebP and JPEG photography, SVG brand assets |
| Hosting | Cloudflare Workers static assets |
| Source control | GitHub, production branch `main` |
| Integrations | WhatsApp enquiry links, click-to-call, Google Maps |

No backend, database or payment gateway is required for the current website.

## Repository structure

```text
.
├── index.html                         # Homepage and booking flow
├── style.css                          # Shared responsive design system
├── kr-icon.svg                        # Browser favicon
├── *.webp                             # Optimised brand and vehicle imagery
├── public/
│   ├── app.js                         # Navigation, booking and animation logic
│   ├── app.webmanifest                 # Mobile web app metadata
│   ├── kr-brand.svg                    # Brand monogram
│   ├── icon-192.png / icon-512.png     # App icons
│   ├── fonts/                         # Self-hosted fonts and licences
│   ├── destinations/                  # Real destination photographs (credits on route guide)
│   ├── self-drive-car-rental-proddatur/
│   ├── car-with-driver-proddatur/
│   ├── tempo-traveller-rental-proddatur/
│   ├── mini-bus-rental-proddatur/
│   ├── routes-from-proddatur/          # Travel and destination guide
│   ├── contact/
│   ├── robots.txt
│   └── sitemap.xml
├── wrangler.jsonc                      # Cloudflare deployment configuration
└── README.md
```

## Run locally

Clone the repository and prepare the static assets.

```bash
git clone https://github.com/momoittechnologies-spec/kr-car-rentals-pdtr.git
cd kr-car-rentals-pdtr
mkdir -p public
cp index.html style.css *.webp kr-icon.svg public/
python3 -m http.server 8000 --directory public
```

Open [http://localhost:8000](http://localhost:8000) in your browser. Python 3 is only used to serve the local static preview.

## Deployment

The production website is hosted on Cloudflare Workers. The connected GitHub repository automatically builds and deploys updates pushed to `main`.

1. Update the root homepage, stylesheet, shared JavaScript or relevant service page.
2. Verify mobile and desktop navigation, internal links and booking logic.
3. Commit and push the changes to `main`.
4. Cloudflare copies the root web assets into `public/` and uploads the static site using Wrangler.

Production URL — [kr-car-rentals-pdtr.momoit-technologies.workers.dev](https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/)

## SEO and maintenance

- [XML sitemap](https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/sitemap.xml)
- [Robots directives](https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/robots.txt)
- Keep the address, opening hours and contact details aligned with the Google Business Profile.
- If a custom domain becomes primary, update canonical URLs, sitemap URLs, social metadata and structured data together.
- Submit the sitemap through Google Search Console after verifying ownership of the production domain.

Vehicle images are illustrative. Rental rates, actual fleet availability and terms are confirmed directly by KR. The website prepares enquiries and does not collect payment or automatically confirm reservations. Review excerpts link to the public listing for current information.

## Business contact

**KR Car Rentals Proddatur**  
Korrapadu Road, APHB Colony  
Proddatur, Andhra Pradesh 516360, India

- **Phone:** [+91 99126 88125](tel:+919912688125)
- **WhatsApp:** [Send an enquiry](https://wa.me/919912688125)
- **Hours:** Open 24 hours, every day
- **Directions:** [Google Maps and contact page](https://kr-car-rentals-pdtr.momoit-technologies.workers.dev/contact/)

---

<p align="center">
  <strong>Exclusively developed by <a href="https://www.momoittechnologies.com/">MOMO IT TECHNOLOGIES</a></strong><br>
  © 2026 KR Car Rentals Proddatur. All Rights Reserved.
</p>

<p align="center"><sub>Third-party fonts are distributed under their respective open font licences in <code>public/fonts/</code>.</sub></p>
