# Design Brief

## Direction

Cafe Noir — Premium dark luxury coffee shop showcasing brand and menu with minimalist restraint.

## Tone

Pure black backgrounds with white text and gray accents create maximum luxury contrast; refined minimalism without brutalism.

## Differentiation

Absolute pure black (#000000) foundation with alternating near-black (#0a0a0a) cards; every section boundary deliberate rather than ambiguous.

## Color Palette

| Token           | OKLCH         | Role                          |
| --------------- | ------------- | ----------------------------- |
| background      | 0.08 0 0      | Pure black page background    |
| foreground      | 0.98 0 0      | Near-white text               |
| card            | 0.12 0 0      | Near-black card surfaces      |
| muted           | 0.15 0 0      | Dark gray section backgrounds |
| muted-foreground| 0.5 0 0       | Gray-400 subtitles/accents    |
| border          | 0.2 0 0       | Subtle dark gray dividers     |
| accent          | 0.7 0 0       | White highlights (minimal)    |

## Typography

- Display: Space Grotesk — bold, clean, luxury headlines (2xl to 6xl)
- Body: DM Sans — refined subtitles and body text (sm to base)
- Scale: hero `text-5xl md:text-6xl font-bold`, h3 `text-3xl font-semibold`, label `text-sm`, body `text-sm md:text-base`

## Elevation & Depth

Cards use `shadow-lg` with no glow; surfaces layer through luminance alone (pure black → near-black → card backgrounds). No drop shadows on text.

## Structural Zones

| Zone    | Background           | Border                    | Notes                              |
| ------- | -------------------- | ------------------------- | ---------------------------------- |
| Header  | bg-black             | border-b border-gray-900  | Fixed navbar with logo/nav links   |
| Hero    | bg-black             | —                         | Centered heading + CTA button      |
| Menu    | bg-[#0a0a0a]         | —                         | Cards with rounded-2xl corners     |
| About   | bg-black             | —                         | Text-centered brand story          |

## Spacing & Rhythm

Sections: `py-16 md:py-24` for breathing room. Cards: `p-6` with `gap-8` grid. Headings: `mb-6 md:mb-12`. Subtitles: `mb-8`.

## Component Patterns

- Buttons: `rounded-full px-6 py-2` white on black, no borders
- Cards: `rounded-2xl bg-[#111] p-6`, scale on hover
- Badges/labels: `text-sm text-gray-400`

## Motion

- Entrance: Hero heading fade-in + slide-up on load (0.8s ease-out)
- Hover: Menu cards scale 1.05x with smooth transition
- Decorative: None; all motion serves interaction clarity

## Constraints

- No gradients, no neon, no color transitions across hue
- Grayscale palette only; colors stay within 0–360° range (neutral)
- All text must meet AA+ contrast (0.98 on 0.08 background)
- Animations follow Framer Motion choreography; no default/staggered animations

## Signature Detail

Pure black background with zero fallback color — forces absolute visual commitment to luxury restraint and eliminates any "generic dark mode" impression.
