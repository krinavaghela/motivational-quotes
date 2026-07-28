## 2025-02-18 - Optimized data fetching for quotes
**Learning:** For Next.js static exports, when client-side static JSON fetch is used repeatedly, it causes redundant network requests. Using simple shared promise tracking prevents multiple fetches of the same file concurrently and caches the data correctly.
**Action:** Always implement a promise tracker and in-memory cache when serving static JSON data to frontend clients. Ensure that rejected promises are cleared to allow future retries.
