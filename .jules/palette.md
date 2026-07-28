## 2026-07-28 - Missing ARIA Labels on MUI IconButtons
**Learning:** MUI `IconButton` components across this app's various screens (like index, Settings, Favorites, and Category) frequently lack `aria-label` attributes. This is a recurring pattern that severely impacts screen reader accessibility since the buttons only contain icons.
**Action:** When creating new components or modifying existing ones, explicitly check all `IconButton` components and add meaningful `aria-label` attributes to ensure they are accessible.
