## 2026-08-26 - [Dynamic ARIA Labels for Icon Buttons in Lists]
**Learning:** Screen readers need context for icon-only buttons in lists. Using dynamic ARIA labels (e.g., `aria-label={`Share quote by ${quote.author}`}`) distinguishes multiple similar buttons and improves accessibility.
**Action:** Always use dynamic string interpolation for `aria-label`s on interactive elements within mapped lists to provide clear context.
