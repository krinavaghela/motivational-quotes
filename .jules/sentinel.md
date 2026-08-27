## 2026-08-27 - Implement CSP in Next.js Static Export
**Vulnerability:** Missing Content Security Policy (CSP) security headers.
**Learning:** Next.js static exports (`next export`) do not support native `headers()` in `next.config.js`. Security headers like CSP must be added via a `<meta httpEquiv="Content-Security-Policy">` tag inside the `<Head>` component. Also, `frame-ancestors` directive cannot be used in a meta tag, and the `<Head>` component must be rendered unconditionally outside of the hydration mounting check in `_app.tsx` to ensure it appears in the statically exported HTML.
**Prevention:** For Next.js static applications, always use meta tags for CSP instead of `next.config.js`, conditionally include `'unsafe-eval'` for development only, and render `<Head>` unconditionally.
