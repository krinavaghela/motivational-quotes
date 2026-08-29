## 2026-08-29 - [Content Security Policy]
**Vulnerability:** Missing Content Security Policy (CSP) headers in statically exported Next.js app.
**Learning:** Next.js static exports don't support `next.config.js` security headers, so CSP must be added via a `<meta>` tag in `_app.tsx`. Because of the hydration mismatch fix returning `null`, the `<Head>` component was not being rendered into the static HTML.
**Prevention:** Always unconditionally render `<Head>` with security meta tags outside of hydration mounting checks in static Next.js apps.
