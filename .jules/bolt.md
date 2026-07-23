## 2024-05-24 - Cache static JSON requests for static Next.js apps
**Learning:** In Next.js static exports, fetching static JSON files (e.g., from `public/data/`) repeatedly on component remounts or concurrent calls leads to redundant network requests and performance degradation.
**Action:** Use an in-memory singleton cache with a shared promise tracker to prevent redundant network requests and efficiently handle concurrent client-side fetches for static JSON files.
