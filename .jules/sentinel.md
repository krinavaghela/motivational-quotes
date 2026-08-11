## 2024-05-24 - Add Security Headers via Meta Tag
**Vulnerability:** Missing Content Security Policy (CSP).
**Learning:** Next.js static exports (`next export`) do not support Next.js native `headers()` configurations in `next.config.js` (like security headers). They have to be implemented using `<meta httpEquiv="Content-Security-Policy">` tags in `pages/_app.tsx`.
**Prevention:** Always use `<meta>` tags for security headers in Next.js applications configured for static export. Ensure `unsafe-eval` is conditionally omitted in production.
