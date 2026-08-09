## 2025-05-15 - Implement Promise Tracking Cache for Data Fetching
**Learning:** When fetching static JSON files (like `quotesByCategory.json`) in Next.js statically exported apps, multiple components or consecutive renders might trigger redundant network requests for the same file.
**Action:** Implement an in-memory singleton cache with a shared promise tracker (`fetchPromise = fetch(...).then(...)`). Ensure that rejected promises are cleared (e.g., `fetchPromise = null` in the `.catch` block) so subsequent calls can retry the fetch instead of permanently caching the failure.
