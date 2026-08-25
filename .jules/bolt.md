## 2026-08-25 - Client-side JSON Fetching Cache and Promise Tracking
**Learning:** The application fetches static JSON files (like `quotesByCategory.json`) for data, which can lead to redundant network requests and concurrent fetches for the same file when navigating categories quickly.
**Action:** Implement an in-memory singleton cache with a shared promise tracker for static JSON requests, ensuring rejected promises are cleared to allow retries.
