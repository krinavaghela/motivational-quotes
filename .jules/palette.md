## 2024-05-22 - Add ARIA Labels to Missing Icon Buttons
**Learning:** Found multiple instances of `IconButton` missing `aria-label` tags, specifically the back button which uses the `<ArrowBack />` icon in `SettingsScreen.tsx` and `FavoritesScreen.tsx`.
**Action:** Adding `aria-label="Go back"` to the back button to improve keyboard and screen reader accessibility. Also check if there are other `IconButton`s missing `aria-label`.

## 2026-08-29 - Contextual ARIA labels in mapped lists
**Learning:** Screen reader users lose context when navigating through lists (like favorite quotes) if interactive elements only have generic labels like 'Delete' or 'Share'.
**Action:** Always use dynamic string interpolation for aria-labels within mapped lists (e.g., `Share quote by ${quote.author}`) to provide specific context for each item.
