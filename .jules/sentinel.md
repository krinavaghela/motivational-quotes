## 2024-05-24 - Content Security Policy in Next.js Static Exports
**Vulnerability:** Missing Content Security Policy (CSP) headers leaving the application vulnerable to XSS and data injection attacks.
**Learning:** Next.js static exports (`next export`) do not support `headers()` in `next.config.js`. Attempting to set security headers there will fail silently or explicitly during build.
**Prevention:** Always implement CSP and other security headers using `<meta httpEquiv="...">` within a `<Head>` component in `pages/_app.tsx` for static export projects.
