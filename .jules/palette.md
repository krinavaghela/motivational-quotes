## 2024-07-25 - Add ARIA Labels to IconButtons
**Learning:** Many MUI `IconButton` components across the application (like those for theme toggling, back navigation, and actions like share or favorite) were missing `aria-label` attributes, making them completely opaque to screen readers.
**Action:** When adding new `IconButton` components, always ensure they have an explicit `aria-label` that clearly describes their action if they only contain an icon without text.
