## 2026-07-27 - Missing CSP headers

**Vulnerability:** Missing Content Security Policy header.

**Learning:** Next.js static exports lack support for traditional header configuration in `next.config.js`. Therefore, applying a CSP meta tag within a layout/Head component is the best mechanism for these projects to get the defense-in-depth benefits of a CSP.

**Prevention:** Remember to inject security headers using meta tags in _app.tsx or the primary root layout for statically exported Next.js sites rather than relying on server-side headers.
