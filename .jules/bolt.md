## 2026-08-22 - Cache static JSON fetch with promise tracker
**Learning:** Concurrent client-side requests for static JSON files (like `quotesByCategory.json`) cause redundant network calls if not synchronized.
**Action:** Use an in-memory singleton cache combined with a shared promise tracker, ensuring rejected promises are cleared so subsequent calls can retry instead of permanently caching failures.
