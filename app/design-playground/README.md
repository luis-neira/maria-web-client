# Design playground

Run `npm run dev` and visit `/design-playground`. It uses the application's appearance control and does not load examination data or require Maria API.

Foundations reflects the current Mantine provider and existing styles. Components and Patterns are reserved for demonstrations of established production code. Experiments are isolated proposals, not approvals. When a proposal is approved, update the relevant design specification as needed, implement or extract the reusable production component, demonstrate that component or pattern here, and remove obsolete experiments. Do not change production screens as part of an unapproved experiment.

The route is registered only when React Router runs in development mode. Production builds exclude the route and its modules. The playground shares the application's appearance preference and content container.

## Typography experiments

Open **Experiments** and scroll to **Typography experiments**. Compare the current baseline with A/B/C reading lists (A versus B first, then B versus C); the questions are illustrative, not curated content. Adjust the separate reading specimen with the family, size, weight, line height, tracking and measure controls. **Reset controls** restores Inter, 1.125rem, 400, 1.6 line height, zero tracking and 38rem measure. Marking buttons use temporary demonstration state. Switch appearance with the header control and resize the browser, including 320, 390, 430, 768, 1440 and 1920 pixels wide.

Compare natural and uppercase display, the section context, upright sage and prayer treatments, the three candidate scales, and the combined study. Scale values shown in the playground are experiments, not production tokens. The actual theme uses Inter Variable for body, Instrument Serif 400 for headings, a 1.65 body line height, and headings from 1.125rem to a responsive 2.25–3rem h1. The production home has a separate 3–6rem title, uppercase Latin greeting and italic welcome; the experiment explores italic Latin and upright guidance. Instrument Serif is loaded at 400 normal and italic; Inter Variable is loaded in normal style at weights 100–900. Font comparisons depend on the font files loading successfully.

The playground inherits the shared 40rem application container, so its desktop compositions do not demonstrate an expansive application width. The type comparisons use illustrative questions because curated questions are fetched from the API; no API is required here. Evaluate legibility and perceived size visually before choosing a family or scale. Nothing in these experiments approves a production decision.

## Font family exploration

Open **Experiments → Typography experiments → Font family exploration** to compare the baseline and systems A–C in the same composition. Expand each settings panel to see the family, responsive size, weight, line height and letter spacing for every role. The baseline uses Inter for questions; the proposals use their assigned serif, with a separate Source Sans 3 alternative in every composition. The font-specific sizes are provisional visual starting points, not approved tokens. Fontsource variable font files are imported only by this development-only playground. Check font loading, appearance and wrapping at both mobile and desktop widths before drawing conclusions.
