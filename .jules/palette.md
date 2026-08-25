## 2026-08-25 - [Accessibility] Dynamic ARIA Labels in Lists
**Learning:** MUI `IconButton` components within mapped lists (like quotes) frequently lack `aria-label` attributes, making them inaccessible to screen readers.
**Action:** When adding `aria-label` attributes to interactive elements within mapped lists, always use dynamic string interpolation (e.g., incorporating the author or item name) to provide contextual descriptions.
