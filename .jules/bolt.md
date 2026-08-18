## 2024-05-30 - Cache static JSON requests for quotes
**Learning:** Static JSON files fetched on the frontend (like `quotesByCategory.json`) are requested multiple times during navigation between categories, leading to redundant network traffic.
**Action:** Always implement a singleton in-memory promise tracker for fetching static JSON files on the frontend to cache the response across client-side navigation.
