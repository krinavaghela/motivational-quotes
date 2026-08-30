## 2026-08-30 - Caching Static JSON File Fetches
**Learning:** Fetching static JSON files like `quotesByCategory.json` repeatedly without a shared promise tracker can lead to redundant network requests and concurrent fetching of the same file.
**Action:** Implement an in-memory singleton cache with a shared promise tracker for client-side data fetching of static JSON files, ensuring rejected promises are cleared (e.g., `fetchPromise = null` in the `.catch` block) to allow retries.
