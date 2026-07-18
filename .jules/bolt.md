## 2024-05-24 - Network Request Elimination via In-Memory Caching
**Learning:** Static files fetched multiple times during client-side navigation can cause unnecessary network overhead. The app fetches a 9KB JSON file whenever a category is clicked, but the data never changes within a session.
**Action:** Implement module-level variable caching with a Promise reference to prevent race conditions during concurrent loads of identical data.
