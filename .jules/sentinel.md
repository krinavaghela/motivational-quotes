## 2026-08-31 - Add Content Security Policy for static export
**Vulnerability:** Missing Content Security Policy (CSP) headers to prevent XSS and other injection attacks.
**Learning:** In Next.js static exports, `next.config.js` headers don't work. CSP must be implemented via `<meta>` tags in `_app.tsx`.
**Prevention:** Use `<meta httpEquiv="Content-Security-Policy">` for static sites and dynamically omit development directives (like 'unsafe-eval') based on `process.env.NODE_ENV`.