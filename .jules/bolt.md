## 2026-08-27 - Caching Static JSON Requests with Promise Trackers
**Learning:** Fetching static JSON files (like `quotesByCategory.json`) repeatedly causes redundant network overhead and potential race conditions if requested concurrently by multiple components.
**Action:** Implement an in-memory singleton cache combined with a shared promise tracker to serve subsequent fetches instantly and deduplicate concurrent requests. Always clear the promise tracker in the `.catch` block so failures aren't permanently cached.
