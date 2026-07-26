## 2024-07-26 - Add Content Security Policy to Next.js Static Export
**Vulnerability:** Missing Content Security Policy (CSP) headers, which help mitigate Cross-Site Scripting (XSS) and data injection attacks.
**Learning:** Next.js static exports (`next export`) do not support native `headers()` configuration in `next.config.js`. Therefore, configuring security headers there has no effect.
**Prevention:** For statically exported Next.js applications, use a `<meta httpEquiv="Content-Security-Policy">` tag within the `<Head>` component in `pages/_app.tsx` as a workaround to enforce CSP on the client side.
