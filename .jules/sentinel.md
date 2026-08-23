## 2026-08-23 - Add Content Security Policy
**Vulnerability:** Missing Content Security Policy (CSP) left the application vulnerable to XSS and data injection attacks.
**Learning:** Next.js static exports do not support `next.config.js` headers, requiring CSP to be implemented via `<meta>` tags in `pages/_app.tsx`. Furthermore, MUI requires `unsafe-inline` for styles, Next.js static exports require `unsafe-inline` for scripts, and `unsafe-eval` is needed for development but must be excluded in production.
**Prevention:** Always ensure CSP is configured via meta tags for static exports, with conditional directives based on `NODE_ENV`.
