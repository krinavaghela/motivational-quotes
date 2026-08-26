## 2024-05-27 - Initializing Bolt Journal
**Learning:** Establishing the journal to track critical performance learnings.
**Action:** Document insights here going forward.

## 2026-08-26 - In-Memory Singleton Caching for Network Requests
**Learning:** Fetching static JSON data without caching can lead to redundant network calls across multiple components or page navigations. Concurrent requests before the first fetch resolves can cause race conditions or duplicate network traffic.
**Action:** Implement an in-memory singleton cache with a shared promise tracker to handle both concurrent requests and subsequent fetch attempts, ensuring rejected promises are cleared (e.g. `fetchPromise = null`) so subsequent requests can retry.
