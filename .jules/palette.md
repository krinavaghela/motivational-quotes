## 2024-08-18 - Dynamic ARIA Labels in Mapped Lists
**Learning:** When using mapped elements (like a list of quote cards), static `aria-label`s on icon-only buttons (e.g., "Share" or "Delete") lack context for screen reader users. They simply hear "Share button" repeatedly without knowing which item it refers to.
**Action:** Always use dynamic string interpolation for `aria-label`s within mapped lists to include contextual information (e.g., `aria-label={\`Share quote by ${quote.author}\`}`). This ensures screen readers announce the action specifically for that item.
