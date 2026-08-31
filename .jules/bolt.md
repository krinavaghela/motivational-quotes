## 2026-08-31 - Client-side Promise Tracking for Static JSON Files
**Learning:** In a static export setup, fetching JSON files for core data (like `quotesByCategory.json`) can lead to redundant network requests and concurrent fetches.
**Action:** Implement an in-memory singleton cache with a shared promise tracker to prevent redundant requests and handle concurrent fetches. Remember to clear the cache promise on rejection to allow retrying and use `!` when awaiting null-typed cache variables to avoid TypeScript TS2531 errors.
