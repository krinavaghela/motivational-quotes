## 2024-05-24 - Cache Static JSON Fetch Requests
**Learning:** The application fetches quotes from a static JSON file (`quotesByCategory.json`) which could trigger multiple concurrent or redundant network requests on client-side routing.
**Action:** Implement an in-memory singleton cache with a promise tracker (clearing on rejection) to serve the data instantly on subsequent requests and resolve concurrent initial requests efficiently.
