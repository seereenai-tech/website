# Seereen AI launch checks

## Search and deployment

- The production origin defaults to `https://seereenai.vercel.app`. Vercel preview builds block indexing. For independent staging builds set `SITE_NOINDEX=true` and keep that flag out of production.
- Run `npm run build` followed by `node scripts/check-seo.mjs` with the same environment settings for both commands. This checks the generated production files before deployment.
- After deployment, verify the public property in Google Search Console. For HTML tag verification, set `GOOGLE_SITE_VERIFICATION` to the token only and rebuild. Submit `https://seereenai.vercel.app/sitemap.xml`. Check the public robots file, a service URL, an unknown URL and the social card.
- When the custom domain is connected and HTTPS works, set production `SITE_URL=https://seereenai.com` and redeploy. Permanently redirect the previous host and www variant to the new origin, preserving paths and queries. Verify the new Search Console property, submit its sitemap and retest FormSubmit delivery.

## Before publication

- Confirm the contracting entity, address, service locations and complaint contact with the business owner. The site currently displays Seereen AI and the supplied email and phone numbers. Add any required registration and contact details in the footer and policies.
- Have local counsel review the relevant jurisdictions, services, refund default, age restrictions, consent language, accessibility obligations and transfers to FormSubmit and Google. For India, check the [phased commencement notice](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf) against the actual launch date.
- Assign someone to handle privacy requests, consent withdrawals and deletion in Gmail. Confirm hosting log retention, backups and processor terms. [FormSubmit's 30-day archive](https://formsubmit.co/documentation) is separate from the mailbox. Check delivery from the production domain.
- Keep permission or creation records for the brand artwork, sand textures, studio and product images in public/. Check included font licences and any third-party marks. Image provenance has not been independently verified. Get client permission and evidence before publishing reviews or measured results.
- Test keyboard navigation, screen readers, 200% zoom, reduced motion, form errors and contrast over the hero artwork. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) is a target, not an audit result.

## Analytics

Leave NEXT_PUBLIC_GA_MEASUREMENT_ID unset to keep tracking off. The footer settings explain this state. There is no need for a consent prompt for a feature that is disabled.

Before enabling GA4, review Google's terms, retention, transfer arrangements and policy disclosures. Disable enhanced measurement and automatic history page views in the data stream to avoid duplicate events or automatic form tracking. The site sends its own [page views](https://developers.google.com/analytics/devguides/collection/ga4/views). Set the public measurement ID in the build environment and rebuild. Check a clean browser for no Google requests before opt-in or after decline, one page view per navigation after opt-in and no more tracking after withdrawal. Never put a secret in a public environment variable.
