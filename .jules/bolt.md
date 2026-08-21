## 2026-08-21 - Cache static JSON fetches with a promise tracker
**Learning:** Concurrent client-side fetch requests for the same static JSON file can lead to redundant network calls if only the final data is cached.
**Action:** Implement an in-memory singleton cache with a shared promise tracker to prevent duplicate requests during the initial fetch, and ensure rejected promises are cleared to allow retries.
