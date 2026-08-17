## 2024-06-25 - Promise Tracking for Static JSON Data
**Learning:** Fetching data from a large monolithic static JSON file (`quotesByCategory.json`) multiple times in a short window creates redundant network requests, especially since all the categories are in the same file.
**Action:** Use a singleton promise tracker to cache the network request while it's in flight or resolved. Crucially, clear the tracker on error (`.catch(() => tracker = null)`) so subsequent calls don't get stuck failing.
