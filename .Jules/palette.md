## 2026-09-01 - Dynamic ARIA labels in mapped lists
**Learning:** Screen readers need context when navigating lists of similar items (like quotes) because generic labels like "Share" or "Delete" are ambiguous when read out of context.
**Action:** Always use dynamic string interpolation (e.g., incorporating the author or item name) in `aria-label` attributes for interactive elements within mapped lists to provide clear contextual descriptions.
