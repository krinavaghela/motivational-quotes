## 2024-08-05 - Add CSP to Next.js static export
**Vulnerability:** Missing Content Security Policy (CSP) headers leaving the application vulnerable to XSS and data injection.
**Learning:** Next.js static export does not support headers in `next.config.js`. You must use a `<meta>` tag for CSP, with appropriate `unsafe-inline` adjustments for Next.js hydration and Material UI styles.
**Prevention:** Implement CSP via `<meta>` tag for static exports from the start, specifically keeping in mind the structural limitations of non-server architectures.
