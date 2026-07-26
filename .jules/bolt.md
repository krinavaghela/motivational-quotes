## 2024-07-26 - Static Data Fetching Optimization
**Learning:** Client-side data fetching for static JSON files (e.g., from `public/data/`) should utilize an in-memory singleton cache with a shared promise tracker to prevent redundant network requests and handle concurrent fetches.
**Action:** Always implement a caching mechanism when retrieving static decouple data from `public` to avoid fetching the same resource repeatedly across component mounts.
