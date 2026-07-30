## 2025-03-05 - Add Content Security Policy to Static Export Next.js App
**Vulnerability:** Missing Content Security Policy (CSP) security headers in static export Next.js application, increasing risk of XSS attacks.
**Learning:** Next.js static exports (`next export`) cannot use `headers()` in `next.config.js`. Instead, security headers like CSP must be implemented using `<meta httpEquiv="Content-Security-Policy">` in `pages/_app.tsx`. Additionally, MUI requires `unsafe-inline` for styles, and Next.js static exports require `unsafe-inline` and `unsafe-eval` for scripts. `frame-ancestors` cannot be used in a meta tag.
**Prevention:** Always use meta tags for CSP in Next.js static exports, carefully balancing security with framework requirements like inline scripts and styles.
