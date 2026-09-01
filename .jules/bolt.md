## 2026-09-01 - Cache static JSON network requests
**Learning:** Client-side data fetching for static JSON files (e.g., from public/data/) lacked an in-memory cache, causing redundant network requests and performance degradation.
**Action:** Implement an in-memory singleton cache with a shared promise tracker to prevent redundant network requests and handle concurrent fetches, ensuring rejected promises are cleared so retries can occur.
