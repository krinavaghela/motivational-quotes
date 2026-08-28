## 2026-08-28 - Caching Static Data Fetches
**Learning:** Concurrent client-side navigation can trigger redundant network requests for the same static JSON file if fetching is not synchronized with a shared promise tracker.
**Action:** Utilize a module-level singleton cache combined with a shared promise tracker to prevent redundant requests, ensuring rejected promises are cleared so subsequent fetches can retry.
