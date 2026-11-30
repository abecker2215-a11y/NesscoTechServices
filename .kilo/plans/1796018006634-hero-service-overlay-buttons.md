# Plan: Hero Service Overlay Buttons with Glassmorphism

## Goal
Turn the four service boxes visible in the hero image (Cybersecurity, Cloud Solutions, Remote & On-Site Support, Managed IT Services) into mouse-over buttons with a glassmorphism effect and slight pop-out on hover, linked to their respective service category pages.

## Current State
- The hero section (`src/app/page.tsx:158`) renders `HeroBanner` which displays `public/hero/homepage-hero.webp` as an `<Image>`.
- The four service boxes are baked into the hero image itself — they are not HTML elements and not clickable.
- The hero copy overlay (`src/app/page.tsx:164`) already has `pointerEvents: 'auto'` and `z-10`, so new overlay buttons can sit on top of the image without conflict.

## Link Targets (existing category pages)
| Hero Box | Target Page | Reason |
|---|---|---|
| Cybersecurity | `/services/category/it-security` | Matches "IT Security" category (Shield icon) |
| Cloud Solutions | `/services/category/cloud-solutions` | Matches "Cloud Solutions" category (Cloud icon) |
| Remote & On-Site Support | `/services/category/it-support` | Matches "IT Support & Helpdesk" category (Headset icon) |
| Managed IT Services | `/services/category/managed-it-services` | Matches "Managed IT Services" category (Briefcase icon) |

## Affected Files
- `src/app/page.tsx` — Add four absolutely-positioned overlay button links over the hero image, positioned at the four service box locations.
- `src/app/globals.css` (or appropriate CSS module) — Add glassmorphism button styles with hover pop-out transform.

## Design Details
- **Glassmorphism**: semi-transparent backdrop blur, subtle border, light text, glass-like appearance.
- **Hover pop-out**: `transform: scale(1.05)` or slight `translateY(-4px)` on hover, smooth transition.
- **Icons**: Lucide icons matching each service (Shield, Cloud, Headset, Briefcase/Server).
- **Responsive**: Buttons sized and positioned as percentages of the hero image; may hide on mobile or stack below image if overlap is poor.
- **Accessibility**: Each link gets an `aria-label` describing the service; focus-visible ring for keyboard navigation.

## Implementation Steps
1. Add CSS classes for glassmorphism buttons (backdrop-filter blur, border, hover transform, transition).
2. In `page.tsx`, wrap the hero image area in a relative container and add four `<Link>` buttons absolutely positioned over the four service box locations.
3. Each button: icon + label, glass styling, hover scale/translate, link to category page.
4. Verify hover states and mobile positioning.

## Validation
- Run `npm run lint` and `npm run build` (or `next build` if available) to confirm no type/lint errors.
- Visually verify hover effects on the four hero boxes.
- Verify each link navigates to the correct category page.

## Open Questions (confirm with user)
1. Confirm the four link targets above are correct — or should any point to a dedicated service page instead of the category page?
2. Should the overlay buttons remain visible on mobile, or be hidden on small screens where image overlap is imprecise?