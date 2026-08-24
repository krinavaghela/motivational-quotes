## 2026-08-24 - Content Security Policy for Next.js Static Export
**Vulnerability:** Missing Content Security Policy (CSP) security headers.
**Learning:** Next.js static exports (`next export`) do not support native `headers()` in `next.config.js`. CSP must be implemented via `<meta>` tags in `_app.tsx`. Additionally, MUI and Next.js require `'unsafe-inline'` for styles and scripts, but `'unsafe-eval'` should be restricted to development.
**Prevention:** Always use `<meta>` tags for security headers in statically exported apps, and conditionally evaluate `process.env.NODE_ENV` for environment-specific directives.
