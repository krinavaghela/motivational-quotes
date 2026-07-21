## 2024-10-24 - Cache static JSON fetches
**Learning:** For static JSON files (e.g., `public/data/quotesByCategory.json`), multiple components fetching the same data concurrently can result in redundant network requests.
**Action:** Use an in-memory singleton cache with a shared promise tracker to prevent duplicate concurrent network requests and return the cached data immediately for subsequent calls.
