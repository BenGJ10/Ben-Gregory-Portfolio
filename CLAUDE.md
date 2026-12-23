# CLAUDE.md

Personal portfolio for Ben Gregory John, live at https://bengregoryjohn.in. A single-page React app built as a static site and hosted on AWS (S3 + CloudFront + Route 53).

## Commands

- `npm run dev`: local dev server (http://localhost:5173)
- `npm run build`: type-check (`tsc -b`) and production build into `dist/`
- `npm run lint`: ESLint (must stay clean)
- `npm run preview`: serve the built `dist/`
- `node scripts/gen-icons.mjs`: regenerate `src/assets/icons/brands.ts` after adding a slug

## Stack

React 19, TypeScript, Vite 8, Tailwind CSS v4 (tokens in `src/index.css` `@theme`, no tailwind.config), framer-motion, lucide-react. Fonts are self-hosted with @fontsource. There are no 3D libraries and no runtime icon CDNs.

## Layout

- `src/data/*.ts`: **all site content** (profile, experience, projects + architecture diagrams, open-source repos, skills, credentials, education). Content edits go here, not in components.
- `src/components/sections/*`: one component per page section, in App order: Hero, About, Experience, Projects (#work), OpenSource, Skills, Credentials, Contact.
- `src/components/ui/*`: shared primitives: `Reveal`/`Rule`, `SectionHeader`, `Monogram` (option E: frameless italic serif "gj" outlined from the font; clicking it in the navbar replays an ink-draw animation), `BrandIcon`, `ProjectDiagram`, `PinnedPhoto`.
- `src/lib/useGitHubStats.ts`: live star/fork/repo counts from the public GitHub API, cached 6h in localStorage, with fallbacks in `src/data/openSource.ts`.
- `src/lib/motion.ts`: shared `EASE` and the `reveal()` props helper.

## Design system: "Paper & Ink" (light only, by decision)

- Palette: paper `#F7F5F0`, paper-deep `#EFECE4`, surface `#FFF`, rule `#E3DFD6`, ink `#17181A`, muted `#6E6B66`, faint `#9C978E`, **one accent, forest `#1F4D3A`**. Use the accent sparingly (links, active state, one italic word). No gradients, no glow blobs, no extra accent colours.
- Type: Instrument Serif for display headings (`font-serif`), Inter for body/UI (`font-sans`), JetBrains Mono for meta labels (`.label` class, `font-mono`).
- Section header: always `<SectionHeader index="0N" label="…" title={…} />`. Sections are numbered in order.
- Motion: content fades in once on scroll (`<Reveal>` / `reveal()`). Hovers are colour or border changes of about 150–300ms. Nothing loops forever, except the blinking green status dot (`StatusDot`) on "Incoming". `MotionConfig reducedMotion="user"` wraps the app. Don't use `animate` for below-the-fold content; use `whileInView`.
- Logos: tech and social marks use `<BrandIcon>` (monochrome, brand colour on group hover) with paths generated from simple-icons@11 (v11 because later versions dropped the AWS and LinkedIn marks). Marks that only exist in newer releases (e.g. Claude) come from the `simple-icons-latest` alias, listed in `LATEST_SLUGS` in the generator. Company and certification logos keep their real colours.
- Project figures: icon-based architecture diagrams in the style of the repos' own diagrams (brand and AWS service logos on white tiles, left-to-right flow, dashed AWS/Azure boundary). Each project needs a `diagram` spec: 4–5 columns, ≤3 nodes per column, labels ≤ ~16 chars, subs ≤ ~20 chars, every node has an `icon` (a brand icon or a generic lucide key). Arrows join every node in a column to every node in the next, so order the columns so that is true. There are no "Fig." captions.
- Projects shown (by decision): Agora (private repo, no link), Hirers, Savora, TraceLink, Incrypt, Smart Expense Tracker, plus AI: Digital Twin, Code Analyzer Agent, HealthLetter, Network Security MLOps. No project shows a live-site link (by decision).

## Content rules

- No phone number anywhere on the site (by decision).
- Profile photo: `src/assets/bengregory.jpg`, shown in colour (no filters), presented by `<PinnedPhoto>`. The style is `PROFILE.photoStyle`: 'card' by decision (formal styles in `<Portrait>`: frame | arch | circle | card | marks | block; playful prints in `<PinnedPhoto>`: pinned | taped | sticky | clipped | stacked).
- The button text is "Resume", without accents.
- The contact form posts to formsubmit.co. Keep the `_honey` field.

## Deploy (done by the owner, not automatically)

```
npm run build
aws s3 sync dist/ s3://<bucket> --delete
aws cloudfront create-invalidation --distribution-id <id> --paths "/*"
```
