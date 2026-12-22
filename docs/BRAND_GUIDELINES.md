# Tama Andrea — Brand Guidelines

## Brand foundation

**Brand name:** Tama Andrea  
**Positioning:** Personal Technology & Digital Exploration  
**Brand idea:** Learn, test, document, and share useful things about technology.

Tama Andrea is a personal knowledge platform, not a design agency or IT service marketplace. The website should feel like a thoughtful technology journal and portfolio of real experiments: confident, curious, practical, and credible.

### Content pillars

1. **Computing & Linux** — operating systems, open source, software, hardware, and troubleshooting.
2. **AI & Automation** — practical AI tools, automation experiments, and responsible use of AI.
3. **Networking & Telecommunications** — internet infrastructure, computer networks, fiber optics, and telecom learning.
4. **Digital Exploration** — web projects, apps, useful tools, digital culture, and technical discoveries.

Clearly distinguish verified results, personal experiments, learning notes, and opinions. Do not imply credentials or production experience that are not actually held.

## Visual concept

**Oceanic Digital Identity × Neo-Brutalist Editorial**

The original Tama Andrea logo uses bright ocean-blue on a white field. That blue is the brand anchor. A deeper ocean blue provides readable contrast, while teal, coral, golden yellow, and lavender add controlled colour.

The visual character combines:
- A clear editorial grid and generous spacing.
- Strong 2px outlines and offset hard shadows.
- Expressive, oversized typography for important headings.
- Modular cards with distinct colour roles.
- Clean navigation and accessible content hierarchy.
- Small purposeful motion rather than decorative animation everywhere.

This is neo-brutalism with editorial discipline: structured, energetic, and professional—not chaotic, childish, cyberpunk, or overloaded.

## Official colour palette

| Token | Hex | Role |
|---|---|---|
| Logo Ocean Blue | `#1CA4EA` | Primary brand recognition, logo-derived details |
| Deep Ocean | `#075E96` | Primary buttons, important links, readable blue text |
| Sea Mist | `#D8F0FF` | Soft blue surfaces, hover states |
| Deep Ink | `#142D40` | Main text, outlines, hard shadows |
| Cloud White | `#FFFFFF` | Content cards and clean panels |
| Mist Paper | `#F3F8FC` | Default page background |
| Teal Current | `#48C7B4` | Secondary accent and status details |
| Coral Reef | `#F27C70` | Small expressive accents |
| Sun Gold | `#F2CC65` | Highlights and selected tabs |
| Soft Lavender | `#B8B8EE` | Quiet visual variation and placeholders |

### Colour application

- Keep the logo blue recognisable; do not replace it with navy.
- Use Deep Ocean for small blue text and primary interactive surfaces. White text on Logo Ocean Blue is not sufficiently contrasted for ordinary interface text.
- Use Deep Ink for body text and most outlines.
- Use teal, coral, gold, and lavender as supporting accents, not competing brand primaries.
- Keep long-form reading surfaces white or Mist Paper.
- Assign one main accent per component; do not put every accent colour into every card.
- Avoid unrelated neon gradients, glass effects, and arbitrary rainbow palettes.

A useful starting composition is approximately 55% Mist Paper/Cloud White, 25% Deep Ink/Deep Ocean, 12% Logo Ocean Blue/Sea Mist, and 8% combined accents. Treat this as art direction, not a rigid measurement.

## Logo usage

- Use the original approved logo: `/assets/images/brand/logo-tamaandreastudio.jpg`.
- Keep the logo on its white field, with original proportions and colour.
- Do not stretch, recolour, rotate, crop the mark itself, or add effects inside the mark.
- In the public and admin headers, keep it near the brand name.
- Public brand text should read **Tama Andrea**, not Tama Andrea Studio.
- When space is constrained, use the logo at a readable square size.

## Typography

- **Space Grotesk:** headings, navigation, body copy, and interface labels.
- **DM Mono:** section numbers, category labels, metadata, technical tags, and small system-like details.

Use bold, tight headings to make sections easy to scan. Keep paragraphs readable and line lengths controlled. Monospace is a supporting voice, not the main reading typeface.

## Layout and components

- Homepage sections: About, Explore, Notes, Experiments, and Connect.
- Use 2px Deep Ink outlines and restrained 4–7px hard shadows.
- Use square or subtly rounded geometry; avoid excessive pill shapes.
- Primary actions use Deep Ocean with white text.
- Secondary actions use Cloud White or Sun Gold with Deep Ink text.
- Use teal, coral, and lavender as accents; never rely on colour alone to communicate status.
- Use wide editorial spacing on desktop and a clear single-column flow on mobile.

## Brand voice

- Clear, grounded, curious, and technically literate.
- Indonesian as the main language, with familiar English technical terms when more precise.
- Explain what was done, what was observed, and what remains uncertain.
- Prefer useful examples over exaggerated claims.
- Avoid unsupported superlatives.
- Do not position the website as a service studio unless the strategy changes deliberately.

## Motion and micro-interactions

- GSAP + ScrollTrigger: word reveals, section entrances, and hero transitions.
- Motion JavaScript API: card entrances and subtle hover responses.
- Lenis: optional smooth scrolling and anchor navigation.
- Keep most transitions around 0.18–0.75 seconds.
- Respect `prefers-reduced-motion: reduce`; content must remain readable without animation.
- Never animate the same element with multiple animation libraries at once.

## Accessibility and quality control

- Use Deep Ocean, Deep Ink, and Cloud White for ordinary text combinations.
- Reserve bright Logo Ocean Blue for the logo, decorative accents, and sufficiently large bold type.
- Provide visible keyboard focus states and meaningful image alt text.
- Verify contrast, keyboard navigation, reduced-motion behaviour, responsive layout, and image loading before release.

## Brand acceptance checklist

- [ ] Official logo is used without distortion.
- [ ] The name is consistently Tama Andrea.
- [ ] Ocean Blue is recognisable but not used for every surface.
- [ ] Teal, Coral, Gold, and Lavender are controlled supporting accents.
- [ ] Neo-brutalist outlines, grid, and hard shadows are consistent.
- [ ] Headings, body text, and metadata have clear typographic roles.
- [ ] Copy accurately reflects the site's learning and project content.
- [ ] Mobile layout, accessibility, and reduced-motion behaviour are verified.
