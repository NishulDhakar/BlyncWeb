# Blync interface guidelines

## Direction

A calm practice workspace with clear next steps. Preserve the existing warm neutral light palette, neutral dark palette, Space Grotesk headings and Parkinsans body font. Use the arcade palette inside games where it conveys play state. The UI/UX skill's accessible education guidance informs focus, legibility and target sizes; its generic typography and sales patterns are not adopted.

## Shared foundations

| Element | Rule |
| --- | --- |
| Page | `bg-background text-foreground`; content max width 72rem, 1rem mobile gutters |
| Card | `bg-card border-border rounded-xl` or `rounded-2xl`; 20–24px padding |
| Supporting text | `text-muted-foreground`; readable line height, usually 14–16px |
| Heading | Space Grotesk; balanced text; one descriptive H1 |
| Primary action | `bg-primary text-primary-foreground`; state the next action |
| Secondary action | Bordered surface with a visible hover and keyboard focus state |
| Spacing | Base steps 4, 8, 12, 16, 24, 32, 48, 64px |
| Motion | Short color/opacity changes; respect reduced motion and keep content visible |
| Status | Pair color with words or icons; distinguish free guide access from Pro gameplay |

Use semantic tokens already defined in `src/app/globals.css`. Avoid white-opacity borders and surfaces that assume dark mode. Validate contrast in the rendered interface before asserting compliance.

## Interaction

- Use links for navigation and buttons for actions. A guide link should say “View challenge” or “Read the rules.”
- Aim for 44px controls, especially navigation, filters and icon actions.
- Keep keyboard focus visible. Name icon controls and mark active navigation with `aria-current`.
- Expose filter state with `aria-pressed`, show a result count and provide an empty-state reset.
- Reserve primary actions for starting or continuing practice. Place community and installation actions after the core task.
- Show Pro requirements and prices before users reach a paywall. Do not promise free play when only guides are free.
- Keep labels visible on forms and show errors near affected fields. Confirm destructive admin operations with a clear record count.

## Page patterns

**Discovery:** descriptive heading → free guide / Pro explanation → beginner route → search and category filters → consistent game cards.

**Guide:** breadcrumbs → game name, purpose and access → rules and worked example → practice action → related games.

**Results:** outcome → mistakes and reasoning → one relevant next exercise → personal progress.

**Admin:** desktop sidebar / mobile drawer → page breadcrumb → key metrics or actions → search/filter → table → pagination. Keep record-level links usable with a keyboard and keep bulk actions scoped to visible selection.

## Review before release

Check both themes at 375, 768 and 1440px; long names and empty data; keyboard traversal; drawer Escape/focus return; table pagination after deletion/filtering; reduced motion; loading and error feedback; and auth/role restrictions. These are release checks, not a claim that every legacy page has been migrated or visually verified.
