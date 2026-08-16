## 2024-05-24 - Add ARIA Labels to IconButtons
**Learning:** Icon-only buttons often lack accessible names, making them difficult for screen reader users to understand. MUI's `IconButton` component does not automatically provide an accessible name unless one is explicitly set using `aria-label`.
**Action:** Always add `aria-label` attributes to `IconButton` components, especially when they only contain an icon and no visible text.
