## 2026-08-24 - Cache Static JSON Data Fetches
**Learning:** Fetching static JSON data files on every client request without caching causes unnecessary network overhead and redundant processing, especially in React apps that may re-render or refetch.
**Action:** Implement a singleton cache with a promise tracker for client-side data fetches. Clear the promise tracker on rejection so subsequent calls can retry the fetch instead of permanently caching the failure.
