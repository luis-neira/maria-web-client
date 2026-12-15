# Maria — V0 Design System

> Maria is an internal codename, not a public-facing product name. This handoff consolidates the established design decisions for the application flow. It is not a new screen-level approval.

## Design direction

**Contemporary Sacred Minimalism.** A text-first Roman Catholic Examination of Conscience, with the contemplative atmosphere of a Final Fantasy title screen and the elegant orientation and navigational restraint of Ghost of Tsushima. The sage-like narrative voice is wise, compassionate, literary but accessible. Draw on the qualities of these inspirations, not their characters, assets, logos, or exact interfaces.

- Mobile first; full feature parity on desktop. Larger layouts progressively enhance the mobile experience.
- Create a sense of wonder through typography, composition, meaningful transitions, and spiritual purpose, not fantasy imagery or gamification.
- Use a restrained palette, spacious typography, subtle separators, and a strong hierarchy. The examination workspace prioritizes readability, orientation, and efficiency over cinematic effects.
- Home, preparation and conclusion may use a centered, contemplative composition. No images, illustrations, audio, textures or gradients in the v0 home experience.
- No spiritual scores, rewards, completion bars, streaks, or reactions to marks.

## Color roles

| Role                | Light     | Dark      |
| ------------------- | --------- | --------- |
| Canvas              | `#F7F6F2` | `#181A1C` |
| Surface             | `#EDECE7` | `#24272A` |
| Primary text        | `#242522` | `#E9E6DE` |
| Muted text          | `#77756D` | `#A19E95` |
| Border              | `#D6D3CA` | `#42423E` |
| Venetian red accent | `#843F36` | `#CC8076` |
| Antique gold        | `#A48C60` | `#C0AA80` |
| Selected surface    | `#ECE6E0` | `#292628` |
| On accent           | `#FFFFFF` | `#181A1C` |

Gold is primarily decorative, not the default text color for small labels. Validate contrast against the actual surface before using any role for text or interactive states. In particular, muted text and gold may need an accessible foreground alternative on some surfaces. Do not communicate selection or state using color alone.

### Mantine primary color

Venetian red, shades 0–9 in order:

```
#FBF1EF #F3E0DC #E8C3BC #D99E94 #CC8076
#AE5B50 #98493F #843F36 #6B3029 #50231F
```

Primary shade: light `7`, dark `4`.

## Typography

| Role               | Family           | Treatment                    |
| ------------------ | ---------------- | ---------------------------- |
| Display, headings  | Instrument Serif | Regular                      |
| Poetic guidance    | Instrument Serif | Italic                       |
| Body and interface | Inter Variable   | Readable, restrained weights |

Use Fontsource self-hosted fonts in the production application. Do not introduce remote font requests just for this design. Use suitable serif and sans-serif fallbacks while fonts load. Home title approximately 48–56 px on mobile and 80–96 px on large screens, fitting one line only when space permits; on mobile prefer `Examination` / `of Conscience`. Home menu approximately 16–18 px. Other exact screen typography is governed by individual screen specifications, not inferred from the HTML prototype.

## Mantine integration

- React and Mantine are the existing intended frontend foundation; use the repository's actual versions and conventions.
- Mantine is the single source of truth for design tokens; use CSS Modules for component-specific styling where appropriate.
- Prefer `createTheme`, `Component.extend`, `cssVariablesResolver`, built-in CSS variables, component props and `styles`/`style` APIs. Use `theme.other` and the resolver only when Mantine lacks an appropriate semantic concept.
- Regular CSS is permitted when necessary. Do not introduce Tailwind, Emotion, additional UI or animation libraries, or parallel token systems.
- The standalone HTML reference uses plain CSS because it is a portable prototype, not production styling architecture. Do not copy its CSS as a new token system into React.

## Home page (approved copy, updated entry point)

- Greeting: `Pax vobiscum`, displayed uppercase.
- Heading: `Examination of Conscience`.
- Poetic message: `Of all the journeys you may undertake, none is greater than the journey toward God.`
- Description: `A Catholic guide to examining your conscience in the light of the faith.`
- Sole menu item: `Begin Examination`. Earlier independent entry points for the Ten Commandments and Precepts of the Church are superseded.
- Centered symmetrical composition, slightly above center on desktop, vertically centered on mobile where space allows. Minimum viewport height `100dvh`; reduce empty space before allowing natural scrolling. No horizontal overflow.
- One understated divider: two thin gold lines with a small red diamond.
- Primary navigation uses symmetrical serif daggers `†` as decorative highlights, about 1.5–1.7 times the menu text size. Highlight fade about 150–200 ms without layout shift; hide decorative marks from assistive technology.
- Begin Examination is the default highlighted choice. No autofocus. Semantic navigation, Tab and Enter; arrow navigation is only meaningful for menus with multiple items.
- Upper-right unobtrusive sun/moon color-scheme control. Initial system preference; nonpersonal preference may be persisted locally. Theme changes do not reset examination state.
- No public app name, conventional header/footer/sidebar, scripture quotation or privacy notice on the home screen in v0.
- Opening entrance: coordinated fade greeting/title 0–400 ms; poetic message/description 100–500 ms; separator/menu 200–600 ms. First home visit per browser session only; never block interaction. Idle screen is static. Respect reduced motion. Subsequent transitions are subtle, not prolonged.

## Shared interaction principles

- The guide speaks at major moments rather than before every question.
- Audience selection is progressively revealed on one screen; final Continue is explicit.
- Distinguish navigation highlights (daggers) from marking controls (bookmarks).
- Mark for reflection is an independent bookmark control. The question's primary text does not change color when marked. No running count.
- Visited labels indicate navigation history, not spiritual completion.
- Educational material expands inline only when curated content exists.
- Use Previous and Next for recommended navigation; allow free exploration.
- Summary and conclusion remain revisitable until explicit session termination.

## Accessibility and responsive verification

Use semantic headings, links and buttons; clear accessible names and state; visible focus; touch targets approximately 48–56 px where practical; sufficient contrast; no color-only meaning; no motion dependency; and no horizontal overflow. Keep text readable at zoom and permit vertical scrolling. Verify light and dark at 320×568, 390×844, 430×932, 768×1024, 1440×900 and 1920×1080. These are verification targets, not fixed device-specific layouts.

## Scope boundary

This document consolidates agreed system-level direction. Screen-specific layouts, exact spiritual prayers beyond the established home copy, other narrative wording, chapter names, and export presentation remain subject to their individual specifications. The accompanying HTML is a reconstruction of the approved flow and exploratory design, not a pixel-perfect export or production implementation.
