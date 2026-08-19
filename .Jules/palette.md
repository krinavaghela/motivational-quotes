## 2024-05-18 - Dynamic ARIA labels for mapped lists
**Learning:** When adding `aria-label` attributes to interactive elements within mapped lists (like quotes or specific records), static text can be ambiguous for screen reader users.
**Action:** Leverage dynamic string interpolation (e.g., incorporating the author or item name) to provide contextual descriptions for screen readers, making it clear which specific item the action applies to.
