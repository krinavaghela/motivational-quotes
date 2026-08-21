## 2026-08-21 - Add Content Security Policy for Static Export
**Vulnerability:** Missing Content Security Policy (CSP) leaving the application vulnerable to XSS and data injection attacks.
**Learning:** Next.js static exports cannot use `next.config.js` headers for CSP. It must be implemented via `<meta httpEquiv="Content-Security-Policy">` in `pages/_app.tsx`, and `unsafe-eval` must be conditionally excluded in production while preserving `unsafe-inline` for MUI and Next.js hydration.
**Prevention:** Always use meta tags for security headers in statically exported Next.js applications and conditionally manage development directives.
