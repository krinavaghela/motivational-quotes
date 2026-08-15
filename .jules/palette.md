## 2024-05-24 - Contextual ARIA labels for dynamic lists
**Learning:** Adding static aria labels to lists of items (like quotes) makes screen reader navigation repetitive and confusing since users cannot distinguish between "Share" buttons.
**Action:** Always use dynamic string interpolation (incorporating authors/titles) when adding aria-labels to interactive elements within mapped lists.
