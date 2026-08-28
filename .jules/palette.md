## 2026-08-28 - Add contextual aria-labels to icon buttons
**Learning:** Icon-only buttons inside mapped lists (like quotes) need dynamic `aria-label` attributes to provide necessary context to screen readers, instead of generic labels like "Share" or "Delete".
**Action:** When adding `aria-label` attributes to interactive elements within mapped lists, use string interpolation (e.g., incorporating the author or item name) to make the label context-aware.
