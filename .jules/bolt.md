## 2024-05-18 - Promise Tracker Memory Leaks
**Learning:** When implementing promise trackers for caching network requests, failing to clear a rejected promise will cause all subsequent calls to receive the cached failure, permanently breaking the function until a reload.
**Action:** Always ensure rejected promises are cleared (e.g., `fetchPromise = null`) within the `.catch()` block when implementing singleton promise trackers for data fetching.
