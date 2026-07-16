## 2024-07-16 - [XSS] Sanitize External URLs in React Components
**Vulnerability:** External URLs populated dynamically in components like AthleteDetail.tsx (e.g., href={source.url}) were not validated, opening potential XSS attacks through javascript: URIs.
**Learning:** Even though React sanitizes inner content by default, it does not sanitize href attributes on anchor tags or Link components against malicious schemas.
**Prevention:** Always validate and sanitize user-provided or dynamically fetched URLs to ensure they use safe protocols (http: or https:) before placing them in href attributes.
