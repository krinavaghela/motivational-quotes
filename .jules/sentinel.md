## 2024-05-24 - Content Security Policy for Static Export
**Vulnerability:** Missing Content Security Policy (CSP) security headers.
**Learning:** Next.js static export (`next export`) does not support headers in `next.config.js`, meaning standard security headers are missing by default.
**Prevention:** Use `<meta httpEquiv="Content-Security-Policy">` within the `<Head>` component in `pages/_app.tsx` for static exports.
