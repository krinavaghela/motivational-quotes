## 2025-02-14 - Add Content Security Policy to Next.js Static Export
**Vulnerability:** Missing Content Security Policy (CSP) headers leaving the application vulnerable to XSS and data injection attacks.
**Learning:** Next.js static exports (`next export`) do not support native security headers in `next.config.js`. Therefore, security headers like CSP must be implemented via a `<meta httpEquiv="Content-Security-Policy">` tag in the `<Head>` component (e.g., in `pages/_app.tsx`). Also, Material UI (MUI) requires `'unsafe-inline'` for injected styles, and Next.js development mode requires `'unsafe-eval'`.
**Prevention:** Always implement CSP via meta tags when building static exported React/Next.js applications rather than relying on server configuration if no server is present.
