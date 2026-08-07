## 2024-05-18 - Caching Static Data API Requests
**Learning:** In a static site architecture where data is hosted in local static JSON files and loaded dynamically on the client, frequent component mounts can cause multiple simultaneous network requests for the same exact static file. Standard request batching isn't enough when these requests overlap in time.
**Action:** Always implement a singleton in-memory cache wrapped in a shared promise tracker when fetching static JSON datasets on the client, ensuring failed promises are cleared to allow future retries.
