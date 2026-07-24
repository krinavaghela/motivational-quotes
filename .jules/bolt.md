## 2024-07-24 - [Cache quotes fetch]
**Learning:** Client-side data fetching for static JSON files (e.g., from `public/data/`) should utilize an in-memory singleton cache with a shared promise tracker to prevent redundant network requests and handle concurrent fetches.
**Action:** Implemented caching mechanism in `lib/quotes.ts` to cache static quote data fetched from `quotesByCategory.json`.
