## 2024-08-08 - Promise Tracker Caching
**Learning:** For static JSON files served over the network (like `quotesByCategory.json`), making multiple concurrent fetch requests for different categories causes redundant network load.
**Action:** Implement an in-memory singleton cache with a shared promise tracker. This ensures only a single network request is made, and all concurrent or subsequent calls await the same resolved data promise. Always clear the promise tracker in the `.catch` block so failures aren't permanently cached and subsequent requests can retry.
