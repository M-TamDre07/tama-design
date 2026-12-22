# Design & Motion Guide

## Visual direction: Oceanic Digital Identity × Neo-brutalist editorial

The original logo's bright blue is the brand anchor. The visual system combines that ocean blue with deep ocean, deep ink, teal, coral, golden yellow, and lavender in a deliberate editorial layout—not a generic cyberpunk theme.

### Core tokens

| Token | Value | Usage |
|---|---|---|
| Logo Ocean Blue | `#1CA4EA` | Logo-derived accents and visual recognition |
| Deep Ocean | `#075E96` | Primary actions and readable blue text |
| Sea Mist | `#D8F0FF` | Hover surfaces and soft blue panels |
| Mist Paper | `#F3F8FC` | Main page background |
| Cloud White | `#FFFFFF` | Cards and content panels |
| Deep Ink | `#142D40` | Text, borders, and hard shadows |
| Teal Current | `#48C7B4` | Supporting accent |
| Coral Reef | `#F27C70` | Small expressive accent |
| Sun Gold | `#F2CC65` | Highlights and selected tabs |
| Soft Lavender | `#B8B8EE` | Secondary visual variation |

- Keep the original logo colour. Use Deep Ocean rather than bright logo blue for small interactive text.
- Use one dominant accent per component; avoid combining all accent colours in one card.
- Borders are usually 2px solid Deep Ink.
- Shadows are offset hard shadows rather than blurred elevation.
- Use a consistent grid, editorial spacing, and strong typography.
- Avoid excessive gradients, glassmorphism, neon glows, or decorative 3D effects.
- Use the same logo, color roles, and typographic scale across the public site and admin.
- See `docs/BRAND_GUIDELINES.md` for complete brand, voice, and usage guidance.

### Typography

- Space Grotesk for headings and interface copy.
- DM Mono for section labels, metadata, technical tags, and indices.
- Avoid small body text; keep article text readable and line length controlled.

## Animation responsibilities

Pinned library versions in the current implementation: GSAP 3.15.1, Motion 15.0.2, and Lenis 1.3.30. Keep the versions pinned and update them deliberately after checking release notes and browser compatibility.

Do not let three animation libraries compete for the same element.

### GSAP + ScrollTrigger

Use for:
- Word-by-word heading entrance.
- Section heading reveal when scrolling into view.
- Hero composition entrance.
- Larger, timeline-based sequences that need precise timing.

Keep timelines short. Most transitions should complete within roughly 0.4–0.8 seconds.

### Motion JavaScript API

Use for:
- Small card entrance effects.
- Hover lift and hard-shadow response.
- UI feedback for interactive elements.

This site uses the JavaScript API from the `motion` package. It does not use Motion for React, because the project is plain HTML/CSS/JavaScript.

### Lenis

Use for optional smooth scrolling and anchor navigation. Keep native touch scrolling available and avoid aggressive momentum settings.

When GSAP and Lenis are both active, use one animation frame loop and connect Lenis updates to ScrollTrigger. Do not run a separate Lenis RAF loop at the same time.

### Accessibility and performance

- Respect `prefers-reduced-motion: reduce`.
- Never make content visible only after an animation runs.
- Animate transform and opacity before animating layout properties.
- Keep images lazy-loaded below the fold.
- Avoid scroll-jacking and excessive parallax.
- If a CDN or animation module fails, the page must remain functional.
- Test on a low/mid-range phone as well as desktop.
- Confirm there is no horizontal overflow at 320px, 375px, 768px, and wide desktop viewports.

## Content patterns

- Notes cards: title, category, date, excerpt, optional cover image.
- Experiment cards: title, topic, explanation, optional preview, optional demo/repository links, and concise technology tags.
- Avoid fake usage metrics, fake testimonials, or claims that imply professional credentials not yet earned.

## References

The original implementation was inspired by the user's supplied Neo-brutalist website screenshots and motion tutorial screenshots. The implementation is an original layout and does not copy another creator's source code.
