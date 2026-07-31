## 2024-05-18 - Missing ARIA Labels on Icon Buttons
**Learning:** MUI `IconButton` components frequently lack `aria-label` attributes across various screens in this application, reducing screen reader accessibility. Adding dynamic context to labels (e.g., "Share quote by Author") is an effective pattern.
**Action:** When adding or modifying icon-only buttons, always ensure an `aria-label` is present and consider using string interpolation to provide item-specific context in lists.
