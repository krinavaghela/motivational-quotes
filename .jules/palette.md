## 2024-07-16 - Icon Button Accessibility
**Learning:** MUI's `IconButton` components do not automatically infer or require an accessible name from their child icon elements (like `<Home />` or `<Settings />`). If no `aria-label` is provided, screen readers will read them as unlabeled buttons, leading to poor navigation experience.
**Action:** When adding new icon-only buttons using MUI's `IconButton`, always explicitly include an `aria-label` attribute describing the action.
