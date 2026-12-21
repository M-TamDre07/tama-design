# Tama Andrea — Brand Guidelines

## 1. Brand foundation

**Brand name:** Tama Andrea  
**Positioning:** Personal Technology & Digital Exploration  
**Brand idea:** Learn, test, document, and share useful things about technology.

Tama Andrea is a personal knowledge platform, not a design agency or IT service marketplace. The website should feel like a thoughtful technology journal and portfolio of real experiments: confident, curious, practical, and credible.

### Brand promise

A clear place to explore technology, understand how things work, and document the process honestly.

### Content pillars

1. **Computing & Linux** — operating systems, open source, software, hardware, and troubleshooting.
2. **AI & Automation** — practical AI tools, automation experiments, and responsible use of AI.
3. **Networking & Telecommunications** — internet infrastructure, computer networks, fiber optics, and telecom learning.
4. **Digital Exploration** — web projects, apps, useful tools, digital culture, and technical discoveries.

The content should distinguish between a verified result, a personal experiment, a learning note, and an opinion. Do not imply professional credentials or production experience that are not actually held.

## 2. Visual concept

**Oceanic Digital Identity × Neo-Brutalist Editorial**

The original Tama Andrea logo uses a bright ocean-blue mark on a white field. That blue is the brand anchor. A deeper ocean blue provides readable contrast, while teal, coral, golden yellow, and lavender add a controlled range of colour.

The visual character combines:
- A clear editorial grid and generous spacing.
- Strong 2px outlines and offset hard shadows.
- Expressive, oversized typography for important headings.
- Modular cards with distinct colour roles.
- Clean navigation and accessible content hierarchy.
- Small purposeful motion rather than decorative animation everywhere.

This is neo-brutalism with editorial discipline: structured, energetic, and professional—not chaotic, childish, cyberpunk, or overloaded.

## 3. Official colour palette

| Token | Hex | Role |
|---|---|---|
| Logo Ocean Blue | `#1CA4EA` | Primary brand recognition, decorative emphasis, logo-derived details |
| Deep Ocean | `#075E96` | Primary buttons, important links, dark blue panels, accessible blue text |
| Sea Mist | `#D8F0FF` | Soft blue surfaces, hover states, subtle backgrounds |
| Deep Ink | `#142D40` | Main text, outlines, hard shadows, dark cards |
| Cloud White | `#FFFFFF` | Content cards, clean panels, logo field |
| Mist Paper | `#F3F8FC` | Default page background |
| Teal Current | `#48C7B4` | Secondary technology accent, status details, selected icons |
| Coral Reef | `#F27C70` | Small expressive accents, stickers, illustrations |
| Sun Gold | `#F2CC65` | Highlight cards, tabs, badges, selected calls to action |
| Soft Lavender | `#B8B8EE` | Quiet visual variation, placeholders, secondary graphics |

### Colour application

- Keep the ocean blue recognisable. Do not replace the logo colour with navy.
- Use Deep Ocean for small blue text and primary interactive surfaces. White text on Logo Ocean Blue does not have enough contrast for ordinary interface text.
- Use Deep Ink for primary body text and most outlines.
- Use teal, coral, gold, and lavender as accents, not as competing brand primaries.
- Keep long-form reading surfaces white or Mist Paper.
- Avoid putting all accent colours into one card. Assign one main accent per component.
- Do not introduce unrelated neon gradients, glass effects, or arbitrary rainbow palettes.

A useful starting composition is approximately 55% Mist Paper/Cloud White, 25% Deep Ink/Deep Ocean, 12% Logo Ocean Blue/Sea Mist, and 8% combined accents. Treat this as art direction, not a rigid measurement.

## 4. Logo usage

- Use the original approved logo file: `/assets/images/brand/logo-tamaandreastudio.jpg`.
- Keep the logo on its white field, with its original proportions and colour.
- Do not stretch, recolour, rotate, crop the mark itself, or add decorative effects inside the mark.
- In the public and admin headers, keep the logo near the brand name so the symbol is not mistaken for a separate product.
- The brand text should read **Tama Andrea**, not Tama Andrea Studio.
- When space is constrained, use the logo at a readable square size rather than shrinking it into an indistinct icon.

## 5. Typography

- **Space Grotesk:** headings, navigation, body copy, and interface labels.
- **DM Mono:** section numbers, category labels, metadata, technical tags, and small system-like details.

Use bold, tight headings to make sections easy to scan. Keep paragraphs at a comfortable line length and normal body size. Monospace is a supporting voice; it should not be used for long paragraphs.

## 6. Layout and component rules

### Homepage

- Header: official logo, concise navigation, one clear contact action.
- Hero: one strong positioning statement, a short explanation, and two useful links.
- About: explain the personal knowledge platform and what it covers.
- Explore: four content pillars, each with a distinct but related surface colour.
- Notes: dynamic articles, explainers, and learning records.
- Experiments: real project cards with optional demo/repository links and stack labels.
- Connect: clear social links and a simple invitation to discuss technology.

### Cards and buttons

- Use 2px Deep Ink outlines and restrained hard shadows (roughly 4–7px).
- Use square or subtly rounded geometry; avoid excessive pill shapes.
- Primary actions use Deep Ocean with white text.
- Secondary actions use Cloud White or Sun Gold with Deep Ink text.
- Teal, Coral, and Lavender are supporting accents; do not rely on colour alone to communicate status.

### Spacing

Use a consistent editorial grid, wide margins on desktop, and single-column reading flow on mobile. Check small screens carefully and avoid horizontal overflow.

## 7. Brand voice

- Clear, grounded, curious, and technically literate.
- Indonesian as the main language, with standard English technical terms when they are more precise.
- Explain what was done, what was observed, and what remains uncertain.
- Prefer practical examples over exaggerated claims.
- Avoid empty superlatives such as “nomor satu”, “revolusioner”, or “paling canggih” unless independently supported.
- Do not position the website as a service studio or offer services unless the brand strategy changes deliberately.

## 8. Motion and micro-interactions

- GSAP + ScrollTrigger: word reveals, section entrances, and composed hero transitions.
- Motion JavaScript API: card entrances and subtle hover responses.
- Lenis: optional smooth scrolling and anchor navigation.
- Motion should support hierarchy and feedback, not compete with content.
- Keep most transitions around 0.18–0.75 seconds.
- Respect `prefers-reduced-motion: reduce`; content must remain readable without animation.
- Never animate the same element with multiple animation libraries at once.

## 9. Accessibility and quality control

- Use Deep Ocean, Deep Ink, and Cloud White for ordinary text combinations.
- Reserve bright Logo Ocean Blue for the logo, decorative accents, and sufficiently large bold type.
- Provide visible keyboard focus states and meaningful image alt text.
- Keep controls labelled and mobile touch targets comfortable.
- Verify contrast, keyboard navigation, reduced-motion behaviour, responsive layout, and image loading before release.

## 10. Brand acceptance checklist

- [ ] Official logo is used without distortion.
- [ ] The name is consistently Tama Andrea.
- [ ] Ocean Blue is recognisable but not used for every surface.
- [ ] Teal, Coral, Gold, and Lavender appear as controlled supporting accents.
- [ ] Neo-brutalist outlines, grid, and hard shadows are consistent.
- [ ] Headings, body text, and metadata have clear typographic roles.
- [ ] Copy accurately reflects the site's learning and project content.
- [ ] Mobile layout, accessibility, and reduced-motion behaviour are verified.
