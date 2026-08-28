## 2026-08-28 - CSP Headers in Next.js Static Export
**Vulnerability:** Missing Content Security Policy (CSP) headers, increasing XSS risk.
**Learning:** Next.js static exports (`next export`) do not support configuring security headers in `next.config.js`. CSP must be set via `<meta httpEquiv="Content-Security-Policy">` within a `<Head>` tag that is rendered unconditionally. MUI requires 'unsafe-inline' for styles, and Next.js requires 'unsafe-inline' for scripts during static hydration. 'unsafe-eval' should be excluded in production.
**Prevention:** Use meta tags for security headers in statically exported apps, and conditionally build the CSP string based on the environment to strictly scope allowed resources while avoiding hydration crashes.
