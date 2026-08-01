## 2024-08-01 - Dynamic ARIA labels for mapped lists
**Learning:** IconButton components inside mapped lists (like favorite quotes) often lack dynamic context for screen readers. Using a static aria-label like "Share" or "Remove" doesn't provide enough context about *which* item is being interacted with.
**Action:** When adding `aria-label` to interactive elements in a list, always use dynamic string interpolation (e.g., `` `Share quote by ${quote.author}` ``) to provide specific context for screen reader users.
