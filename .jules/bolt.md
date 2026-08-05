## 2026-08-05 - Promise Tracker Caching for Static Data
**Learning:** In this architecture, static JSON files fetched client-side (e.g., `quotesByCategory.json`) can be redundantly requested multiple times concurrently if components render and trigger fetches simultaneously.
**Action:** Implement an in-memory singleton promise tracker for client-side data fetching of static JSON files. Ensure rejected promises are cleared (e.g., `fetchPromise = null` in `.catch`) so subsequent calls can retry the fetch instead of permanently caching the failure.
