## 2026-08-30 - Contextual ARIA labels in mapped lists
**Learning:** When rendering interactive elements within lists (like quote cards), static ARIA labels ("Share", "Delete") fail to provide screen reader users with context about *which* item is being affected.
**Action:** Always leverage dynamic string interpolation (e.g., `aria-label={\`Share quote by \${quote.author}\`}`) to ensure screen readers announce specific, actionable context for each list item.
