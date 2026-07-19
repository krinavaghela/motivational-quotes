## 2024-05-18 - Cached Category Quotes Fetching
**Learning:** Category quotes fetching is unnecessarily making repeated JSON network requests when categories are visited. There is no module-level caching available for the promise.
**Action:** Always implement module-level variables or an appropriate mechanism to cache ongoing promises and parsed results for static data that doesn't frequently change, to eliminate redundant requests and parsing.
