## 2024-05-24 - Cache category quotes JSON
**Learning:** Found a pattern of fetching large JSON data arrays client-side on view changes (e.g. `quotesByCategory.json` in `fetchQuotesByCategory`).
**Action:** When a Next.js app fetches static JSON data from the public folder during runtime, caching the promise in-memory prevents redundant network requests and JSON parsing on subsequent page/view loads.
