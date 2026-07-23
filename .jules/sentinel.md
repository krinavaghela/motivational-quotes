## 2025-02-14 - Content Security Policy in Static Next.js Apps
**Vulnerability:** Missing Content Security Policy (CSP) security headers.
**Learning:** Next.js static export (`next export`) cannot use `next.config.js` headers functionality. CSP must be implemented via `<meta httpEquiv="Content-Security-Policy">` in `_app.tsx`. Furthermore, Material UI requires `unsafe-inline` for `style-src` and Next.js hydration without nonces requires `unsafe-inline` for `script-src`.
**Prevention:** Remember that static site generation limits header manipulation; always use `<meta>` tags for basic security headers and adjust CSP directives to accommodate UI frameworks like MUI.
