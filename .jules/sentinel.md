## 2026-08-26 - Missing Content Security Policy in Static Export
**Vulnerability:** The Next.js static export lacked a Content Security Policy (CSP), leaving the application vulnerable to XSS and unauthorized resource loading.
**Learning:** Next.js native `headers()` in `next.config.js` are unsupported in static exports. CSP must be implemented via a `<meta httpEquiv="Content-Security-Policy">` tag in `pages/_app.tsx`, and Material UI / Next.js hydration require specific inline policies. The 'frame-ancestors' directive is invalid in `<meta>` CSP tags.
**Prevention:** Always use `<meta>` tags for security headers in statically exported Next.js applications and conditionally exclude 'unsafe-eval' from 'script-src' based on `process.env.NODE_ENV`.
