## 2024-05-24 - Static JSON Fetch Caching
**Learning:** This Next.js architecture heavily relies on client-side fetching of static JSON files (like `quotesByCategory.json`). Concurrent component mounts or rapid navigation trigger redundant network requests.
**Action:** Always implement a singleton in-memory cache coupled with a promise tracker for these static data fetchers. Ensure rejected promises are cleared (e.g., `fetchPromise = null`) so subsequent calls can retry instead of permanently returning an error.
