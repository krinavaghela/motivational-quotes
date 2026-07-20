## 2024-07-20 - Missing aria-labels on MUI IconButtons
**Learning:** Found a pattern where MUI `IconButton` components were being used with only icon children (like `ArrowBack`, `Share`, `Delete`) but missing `aria-label` attributes. This makes these interactive elements completely invisible/inaccessible to screen readers as they can't determine the button's purpose.
**Action:** Always ensure that any button containing only an icon (especially MUI's `IconButton`) has a descriptive `aria-label` or `title` attribute so screen reader users know what action the button performs.
