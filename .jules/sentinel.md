## 2026-08-08 - Added CSP Security Headers
**Vulnerability:** The application was missing Content-Security-Policy and other security headers, making it vulnerable to XSS and other attacks.
**Learning:** Next.js static exports (`next export`) don't support `headers` in `next.config.js`. Security headers must be added via `<meta>` tags in `pages/_app.tsx`. Also, MUI requires `unsafe-inline` for injected styles, Next.js requires `unsafe-inline` in `script-src` for hydration, and `connect-src` needs `https:` for external APIs.
**Prevention:** When setting up a statically exported Next.js app, remember to inject security headers at the `_app.tsx` level instead of relying on `next.config.js`. Ensure specific directives like `frame-src` and `media-src` account for external media elements.
