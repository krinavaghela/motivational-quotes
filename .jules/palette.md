## 2026-07-19 - Add missing ARIA labels to icon-only buttons
**Learning:** The codebase has a systemic pattern of using `IconButton` components without `aria-label` attributes for icon-only buttons, reducing accessibility for screen reader users.
**Action:** When creating or modifying `IconButton` components, always verify they have a descriptive `aria-label` if they do not contain visible text.