## 2026-08-20 - Add Content Security Policy
**Vulnerability:** Missing Content Security Policy (CSP) in Next.js static export.
**Learning:** Next.js static exports do not support headers in next.config.js, so CSP must be added via a meta tag in _app.tsx.
**Prevention:** Always use meta tags for security headers in static Next.js exports.
