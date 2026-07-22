## 2024-07-22 - Prevent redundant fetch of static JSON
**Learning:** Next.js static JSON files accessed via client-side fetch can cause redundant network requests on navigation.
**Action:** Implement an in-memory singleton cache with a shared promise tracker for static data fetching functions.
