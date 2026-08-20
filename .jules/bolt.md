## 2026-08-20 - Cache category quotes
**Learning:** Client-side data fetching for static JSON files without caching causes redundant network requests.
**Action:** Utilize an in-memory singleton cache with a shared promise tracker to prevent redundant network requests and handle concurrent fetches, ensuring rejected promises are cleared to allow retries.
