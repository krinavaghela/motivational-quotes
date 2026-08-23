## 2026-08-23 - Caching Static Data Requests
**Learning:** Client-side data fetching for static JSON files (like categories) without a singleton promise cache causes redundant network requests when components mount quickly or concurrently.
**Action:** Implement an in-memory cache with a shared promise tracker for static data fetches to consolidate concurrent requests and eliminate repeated network calls.
