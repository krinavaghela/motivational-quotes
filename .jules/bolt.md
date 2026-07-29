## 2024-05-24 - [Cache Static File Fetching]
**Learning:** Static files fetched via HTTP requests inside a function (like `quotesByCategory.json`) are refetched on every call unless explicitly cached in memory. In React/Next.js, this leads to unnecessary network bloat and duplicate parsing when navigating or rendering components that repeatedly invoke the fetcher.
**Action:** Implement an in-memory singleton cache with a shared promise tracker for client-side data fetching of static JSON files to ensure only one network request is made per session and redundant parsing is avoided.
