## 2024-05-24 - Dynamic ARIA labels for Mapped Items
**Learning:** When using ARIA labels for interactive elements within mapped lists (like quotes or specific records), generic labels like "Share" or "Delete" do not provide enough context for screen readers as they repeat.
**Action:** Leverage dynamic string interpolation (e.g., incorporating the author or item name) to provide contextual descriptions for screen readers (e.g., `aria-label={\`Share quote by ${quote.author}\`}`).
