## 2026-08-06 - Dynamic ARIA Labels in Mapped Lists
**Learning:** When rendering interactive elements (like icon-only buttons) within mapped lists, static ARIA labels often fail to provide enough context for screen reader users to distinguish between the items.
**Action:** Use dynamic string interpolation (e.g., `aria-label={\`Remove \${item.name}\`}`) to provide specific, contextual descriptions for each element in the list.
