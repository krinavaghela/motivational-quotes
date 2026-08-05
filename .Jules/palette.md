## 2024-05-24 - Dynamic ARIA Labels in Lists
**Learning:** When using list mapping to render interactive items (like quotes), hardcoded ARIA labels fail to differentiate elements for screen readers. Dynamic string interpolation using item properties (e.g., `quote.author`) is necessary for context.
**Action:** Always include distinguishing information (like item titles or authors) in ARIA labels when mapping over lists of interactive components.
