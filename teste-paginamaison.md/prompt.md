Recreate the website "MAISONFAV" with high visual fidelity as a Tailwind CSS and Vanilla JavaScript landing page.

The result must match the supplied reference website, not a cleaned-up reinterpretation.

Preserve source quirks:
- The sticky property cards use uneven top offsets (4.875rem, 9rem, 13rem) and have 8vh top margins to create a stacked effect.
- The background utilizes a specific "off-white" hex `#f5f5f2` with text in `#090b0c`.
- The custom cursor is hidden on mobile and only active for `.interactive` elements on desktop.

CRITICAL FIDELITY CONSTRAINTS
- All text must use 'DM Sans' for body and 'Instrument Serif' (italic) for accents exactly as mapped.
- Background particles must be rendered on a canvas with specific properties (random size 0.3-1.7, variable speed, opacity 0.15-0.6).
- Mobile navigation is not explicitly detailed; use a simplified responsive version of the desktop nav.
- Metrics in Section 2 must animate from 0 to their target values on intersection.

TECH STACK / DEPENDENCIES
- Tailwind CSS (CDN)
- Iconify-icon 2.1.0 (Solar icons library)
- Google Fonts: DM Sans (300-600), Instrument Serif (Italic)
- Vanilla JS for ScrollTrigger-like reveal logic and custom interactions.

GLOBAL STYLE
- Body: `bg-[#f5f5f2] text-[#090b0c] antialiased selection:bg-[#090b0c] selection:text-white`.
- Headings: `tracking-[-0.075em]` for Hero, `tracking-[-0.06em]` for section titles.
- Custom Cursor: 12px circular white dot with `mix-blend-difference` and `z-[120]`.

ASSET MAP
- Hero Background: `https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/582c47fb-609c-414c-b7cb-b97a2244a442_3840w.png`
- Interior Detail (Metrics): `https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1ce8fcbb-9c73-4ee2-97f6-c0142f5880d7_3840w.png`
- Architecture Detail (Metrics): `https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c2313d4f-4e35-401a-be27-3c7609815c6c_3840w.png`
- Casa Bruma: `https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a0ebec71-6802-43f2-80e7-fce04cafbfbf_3840w.png`
- Val Nera: `https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/91835991-29f0-41cc-9ce7-3c4fe86d6181_3840w.png`
- Terra Alta: `https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/94dd07b9-68ce-46dc-8d77-346e82f9a9bc_3840w.png`
- Private Search Floating: `https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/80b9f6e6-e2db-4cf3-a7f1-55f66eb83d6c_3840w.png`
- Gallery Images: `ba53a468...` (Coastal), `eb486f97...` (Woodland), `c6b106e3...` (Desert), `c92a018b...` (Alpine)
- CTA Image: `https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/8f95761f-0366-4e93-ac1b-8537c39280b3_1600w.png`

LAYER STACK / POSITIONING MAP
- Navigation: `fixed z-50`, height `4.875rem`, transparent to `bg-[#f5f5f2]/75 backdrop-blur-xl` on scroll.
- Hero: Content `z-10`, background image `absolute bottom-[-8vh] z-0`, blur blobs `absolute z-5` with `blur-3xl`.
- Sticky Property Cards: `sticky` position with increasing `top` offsets. Stacking context is naturally determined by document order.
- Particles: `absolute inset-0 opacity-50 pointer-events-none`.

SECTION 1 - HERO
- Large text: "Spaces for a life" (DM Sans Bold) / "fully felt." (Instrument Serif Italic).
- Subtitle: "Independent place-finding studio · Europe & beyond".
- Button: Pill-shaped black button with arrow icon that rotates +45deg on hover.
- Parallax: Image container `translateY` moves 0.12x of scroll position.

SECTION 2 - METRICS
- Layout: Grid with center panel containing three numeric rows.
- Rows: Top/Bottom border lines. Metrics: "17+", "86%", "24h".
- Transition: Reveal classes trigger `opacity-100 translateY-0` using staggered delays (0ms, 70ms, 140ms).

SECTION 3 - PROPERTY STACK
- Three sticky cards. Each card has a full-bleed image and a centered text overlay at `top-[47%]`.
- Overlays: Destination (Uppercase), Title (Large), and "View residence" button.
- Gradient: Bottom-up black gradient `from-black/75`.

SECTION 4 - SERVICES
- Layout: Custom grid `lg:grid-cols-[2.3fr_1fr_1fr]`.
- Card 1: Black background, floating image at `rotate-[-4deg]` that shifts on hover.
- Cards 2 & 3: Neutral backgrounds (`#e9e8e4`, `#dedfdb`) with large number watermarks in corner.

SECTION 5 - TESTIMONIALS
- Three cards in grid. Two are neutral color blocks, one is an image background with an opacity overlay.
- Avatars: 40px circles with initials.

SECTION 6 - PRICING / PLANS
- Compass (€4,800), Private Search (€18,500), Bespoke.
- The center card (Private Search) is `bg-[#090b0c]` and offset by `lg:-translate-y-5`.

GLOBAL ANIMATION / INTERACTION RULES
- Scroll Reveal: `.reveal` class starts at `opacity-0 translateY-12` and animates with `cubic-bezier(.22,1,.36,1)`.
- Metrics: JS function triggers on visibility to increment numbers over 1400ms.
- Cards: Perspective tilt on mousemove (`perspective(56rem) rotateX/Y(5deg)`).
- FAQ: Accordion logic where `max-height` transitions from `0` to `8rem` and icon rotates 45deg.

IMPLEMENTATION REQUIREMENTS
- Use exact original URLs from the ASSET MAP.
- Maintain the exact section order and IDs (`home`, `places`, `approach`, `services`, `contact`).
- Footer must feature the large, transparent-to-white gradient text "MAISONFAV" at `text-[20vw]`.