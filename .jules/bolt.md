## 2025-01-24 - Cache static JSON data fetch

**Learning:** When fetching large static JSON files from the public directory in a client-side app, concurrent render cycles or route changes can trigger multiple simultaneous network requests for the same file, causing unnecessary network overhead.

**Action:** Implement an in-memory singleton cache combined with a shared promise tracker to handle concurrent fetches and prevent redundant network requests.
