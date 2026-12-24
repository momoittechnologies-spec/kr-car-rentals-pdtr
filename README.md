# KR Car Rentals Proddatur

Customer-facing static website by MOMO IT TECHNOLOGIES.

## Deployment

Cloudflare Workers Builds deploys from `main`. The existing build step copies `index.html`, `style.css`, root WebP images and `kr-icon.svg` to `public/`, which already contains the four service pages, JavaScript, manifest/icons, robots.txt and sitemap.xml. Wrangler uploads `public/` as static assets. No backend or database is needed.

Booking enquiries use WhatsApp and are confirmed directly by KR. The site does not take payments or confirm availability automatically. Vehicle imagery is illustrative; prices, exact inventory and rental policies must be confirmed by KR.

If a custom domain becomes primary, update canonical URLs, sitemap URLs, Open Graph URLs and business structured data together, then submit the sitemap to Search Console.
