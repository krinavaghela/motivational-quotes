## 2026-08-23 - Add dynamic ARIA labels to mapped elements
**Learning:** When adding `aria-label` attributes to interactive elements within mapped lists (like quotes or specific records), relying on static labels (like "Share") creates ambiguity for screen reader users navigating sequentially.
**Action:** Always leverage dynamic string interpolation (e.g., `aria-label={\`Share quote by \${quote.author}\`}`) to provide contextual, item-specific descriptions for screen readers.
