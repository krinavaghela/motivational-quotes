## 2024-08-03 - Contextual ARIA labels in lists
**Learning:** When adding `aria-label` attributes to icon-only buttons within mapped lists (like favorite quotes), generic labels like "Delete" or "Share" fail to provide context for screen reader users navigating sequentially.
**Action:** Always leverage dynamic string interpolation in mapped lists (e.g., ``aria-label={`Share quote by ${quote.author}`}``) to provide rich, contextual descriptions for interactive elements.
