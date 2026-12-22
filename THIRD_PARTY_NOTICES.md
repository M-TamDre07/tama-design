# Third-party software and asset notices

This file records third-party components identified in the current production frontend and private admin workspace. It is separate from the proprietary project license in LICENSE.

## Runtime libraries

| Component | Version in this project | License / terms | Usage |
|---|---:|---|---|
| GSAP | 3.15.1 | GreenSock Standard "no charge" License | Public site animation |
| ScrollTrigger | 3.15.1 | GreenSock Standard "no charge" License | GSAP scroll-triggered animation plugin |
| Lenis | 1.3.30 | MIT | Optional smooth scrolling |
| @supabase/supabase-js | 2.118.0 | MIT | Supabase client in the private admin workspace |

### Upstream license references

- **GSAP / ScrollTrigger:** [GreenSock Standard License](https://gsap.com/standard-license) and [GSAP repository](https://github.com/greensock/GSAP). The current GSAP package identifies its terms as the Standard "no charge" License; do not describe it as MIT.
- **Lenis:** [Upstream repository and MIT license](https://github.com/darkroomengineering/lenis).
- **Supabase JavaScript SDK:** [Upstream repository and MIT license](https://github.com/supabase/supabase-js).

## Fonts

| Typeface | License | Source |
|---|---|---|
| DM Mono | SIL Open Font License 1.1 (OFL-1.1) | [Google Fonts / DM Mono](https://github.com/googlefonts/dm-mono) |
| Space Grotesk | SIL Open Font License 1.1 (OFL-1.1) | [Space Grotesk](https://github.com/floriankarsten/space-grotesk) |

The typefaces are requested from Google Fonts. Their font licenses remain independent of the proprietary website license.

## Delivery services and hosted assets

Google Fonts, jsDelivr, unpkg, Vercel, and Supabase are delivery or hosting services, not part of the website proprietary license. Their own service terms and privacy policies apply.

Images, logos, trademarks, icons, media uploaded through the CMS, and content supplied by users or customers may be owned by their respective creators or organizations. They are not automatically covered by the proprietary project license and must not be redistributed without the relevant rights.

## Maintenance note

The production homepage currently loads GSAP/ScrollTrigger and Lenis; the private admin workspace loads Supabase JS. Motion 15.0.2 was listed in an older README entry but is not loaded by the current homepage runtime, so it is intentionally not listed as an active dependency here.

When a dependency, version, font, icon set, or bundled asset changes, update this file after checking the upstream license for the exact version in use. This inventory is a maintenance record, not a substitute for reviewing the actual upstream license text.
