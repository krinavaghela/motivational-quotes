## 2024-10-24 - Cache Static JSON Fetches
**Learning:** The application fetches static JSON files (like `quotesByCategory.json`) which leads to redundant network requests when a user navigates between categories, as each mount triggers a new fetch.
**Action:** Implement an in-memory singleton cache with a shared promise tracker. This prevents multiple concurrent fetches for the same file and caches the result for future uses. Always remember to clear rejected promises (e.g., `promise = null` in `.catch()`) so that temporary network failures don't permanently poison the cache.
