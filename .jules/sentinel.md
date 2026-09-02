## 2026-09-02 - Content Security Policy for Static Next.js Exports
**Vulnerability:** Missing Content Security Policy allowing potential XSS.
**Learning:** Next.js native next.config.js headers are unsupported in static exports, requiring <meta> tags in _app.tsx instead.
**Prevention:** Always use <meta httpEquiv="Content-Security-Policy"> in _app.tsx for static exports and ensure it is rendered unconditionally outside hydration checks.
