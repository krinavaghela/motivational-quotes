## 2026-09-01 - CSP in Next.js Static Export
**Vulnerability:** Missing Content Security Policy allowing unrestricted loading of external resources.
**Learning:** Next.js static export (next export) doesn't support next.config.js headers. CSP must be added via <meta httpEquiv="Content-Security-Policy"> in _app.tsx. It must be unconditionally rendered outside hydration mismatch checks to appear in static HTML.
**Prevention:** Always implement CSP via meta tags for static exports and ensure it renders before any client-side-only rendering checks.
