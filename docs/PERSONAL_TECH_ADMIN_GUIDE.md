# Personal Website CMS Guide

This guide describes the editorial workflow for the Tama Andrea personal technology website.

## 1. Admin access

1. Open the private workspace URL provided by the site owner. The old `/admin` and `/admin.html` paths are disabled. The private route is served by a serverless function and requires the Vercel `ADMIN_ROUTE_KEY` environment variable.
2. Enter the approved Supabase Auth email and password.
3. Enter the six-digit one-time code sent to the private Telegram admin group.
4. Use the Logout button when finished on a shared device.

Admin API access depends on all of the following:
- A confirmed Supabase Auth user.
- That user's UUID listed in the Vercel Production environment variable `ADMIN_USER_IDS`.
- A configured Telegram bot token and private chat/group identifier.
- The Supabase URL and server-side secret/publishable credentials configured in Vercel.

Do not send passwords, OTP codes, Telegram bot tokens, or Supabase secret keys through chat or commit them to Git. Configure secrets directly in the provider dashboards.

## 2. Device and session security\n\nThe Security & Devices tab records a coarse device category, browser family, operating system, login time, and an HMAC of the IP address. It does not collect precise location, hardware serials, or invasive device fingerprints. Admins can revoke an existing device session. Revocation blocks the admin API through the existing Telegram-verified session check.\n\nThe built-in arithmetic challenge is a lightweight first-party anti-automation speed bump, not a strong CAPTCHA or replacement for the existing Supabase password and Telegram OTP factors. Configure `ADMIN_ROUTE_KEY` as a long random Vercel environment secret for Preview and Production separately.\n\n## 3. Profile & Homepage

Use this tab to update the public-facing profile:
- **Hero headline — main phrase:** first part of the homepage headline.
- **Hero headline — accent phrase:** second phrase used to complete the headline.
- **Hero introduction:** short introduction displayed below the headline.
- **Nama personal brand:** normally Tama Andrea.
- **Brand tagline / eyebrow:** short label above the hero heading.
- **TikTok / Instagram / GitHub URLs:** full HTTPS profile links.
- **About headline and description:** the About section.
- **Footer description:** short closing description.

Keep the hero introduction concise. It should describe what the site covers rather than promise services or expertise that is not being offered.

## 3. Media Library

1. Choose a PNG, JPEG, or WebP image.
2. Select the purpose (Experiments, Milestones, Notes, or Profile / general).
3. Choose visibility:
   - **Private:** admin-only; do not use it as a public cover.
   - **Public:** can be shown on the public website.
4. Add concise alt text and an optional internal caption.
5. Upload. The browser converts the image to WebP and requests a short-lived signed upload URL from the server.

Before making an image public, check that it does not reveal private addresses, identity numbers, signatures, QR codes, account numbers, or other personal data.

## 4. Experiments

Use Experiments for projects and technical explorations—not client design work. Suggested examples:
- Debian/Linux setup and troubleshooting notes.
- Small scripts or open-source utilities.
- Networking or telecom experiments.
- AI tool experiments and automations.
- Websites, apps, or prototypes.

For each item:
1. Enter a clear project title.
2. Pick a category such as Computing, AI, Networking, Software, or Experiment.
3. Add a short factual description.
4. Upload a public preview image if useful.
5. Optionally add a live/demo HTTPS URL.
6. Optionally add a public source repository HTTPS URL.
7. Enter technology tags separated by commas (for example: `Debian, Python, Supabase`).
8. Enable “Tampilkan di website” only when the item is ready to be public.
9. Save and verify the Experiments section.

Do not publish private repository links or secrets in descriptions.

## 5. Notes & Articles

Notes can be tutorials, explainers, opinions, research notes, reviews, or learning journals.

1. Enter a specific title.
2. Create or review the slug. Slugs should use lowercase letters, digits, and hyphens.
3. Choose a topic/category (for example Computing, Linux, AI, Networking, Telecom, or Digital).
4. Write a concise summary of at least 10 characters.
5. Write the article body in plain text. Separate paragraphs with a blank line.
6. An optional public cover image can be selected from Media Library.
7. Save as Draft to keep it private, or Published to show it publicly.
8. Published articles are available at `/notes/{slug}` and are added to the dynamic notes sitemap.

The content editor intentionally stores plain text, not raw HTML. This protects the public site from embedded scripts and unsafe markup.

## 6. Milestones

Use Milestones for meaningful learning or community milestones. Only upload certificates or recognitions after checking the image for private personal data. If a milestone does not need to be public, keep it in Draft or Archived status.

## 7. Publishing checklist

- Title and summary are clear and accurate.
- Images are public only when intended.
- Alt text describes the visible content.
- External URLs use HTTPS and open the correct destination.
- No phone numbers, home addresses, OTPs, API keys, or private account details appear in public content.
- Confirm the homepage card and individual Notes URL after publishing.

## 8. Retiring legacy content

The old studio content is hidden with reversible status changes. Do not delete the database tables or audit records as part of routine editorial changes. Keep authentication, Storage buckets, RLS policies, and audit history intact.

## 9. Database publishing and cross-site profile

The admin CMS writes to the Tama Andrea Supabase project. Public visibility is controlled by each content type:
- **Profile & Homepage:** saves `site_config` with the `personal-tech-v1` marker. The public-safe profile fields are reflected by the read-only ecosystem API used by LISO LAB.
- **Experiments:** saves `studio_portfolio`; only rows with **Tampilkan di website** enabled appear publicly. Preview images are optional.
- **Notes & Articles:** saves `studio_news`; only items with status **Published** appear in Latest notes and their `/notes/{slug}` page.
- **Milestones:** saves `studio_achievements`; only Published items appear in the public recognition card and are shared with LISO LAB. Publishing requires a public, ready media asset.
- **Media Library:** stores upload metadata in `studio_media_assets` and image bytes in Supabase Storage. Only public, ready media assets may be used as public covers/evidence.

The LISO product catalogue is owned separately by the LISO LAB repository. Add or update software in LISO's canonical `public/data/software.json`; Tama reads that catalogue but does not edit LISO releases from its admin panel. Layout, topic cards, typography, and decorative hero artwork remain part of the website design rather than CMS records.


## Security controls updated (23 December 2026)

- Supabase Auth still owns email/password sign-in. The existing Telegram OTP remains the second application-level verification step; credentials and bot settings are not reset by the maintenance.
- The browser SDK stores its short-lived auth session in `sessionStorage`, scoped to the current tab, with URL-fragment session detection disabled. Browsers can restore some tab state, so tab closure is not treated as a logout guarantee; the server-side 15-minute idle timeout, 12-hour absolute expiry, revocation flag, and live Supabase Auth session check remain authoritative.
- The server verifies the live Supabase `auth.sessions` row and the OTP-session row on every protected admin API request.
- Admin OTP sessions now have a **15-minute idle timeout** and retain the existing **12-hour absolute maximum lifetime**. Activity updates `last_seen_at`; expired or idle sessions are revoked server-side and require sign-in plus Telegram OTP again.
- The Supabase browser SDK is version-pinned and uses Subresource Integrity (SRI), so a changed CDN response is rejected by the browser.
- The self-hosted arithmetic challenge is only a lightweight anti-automation measure. It is not treated as a substitute for password authentication, Telegram OTP, rate limiting, or server authorization.

**Remaining account-level action:** Supabase Security Advisor still reports leaked-password protection disabled. This project setting must be enabled in Supabase Authentication settings when the plan supports it. It has not been changed by this code maintenance.
