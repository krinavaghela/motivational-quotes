## 2026-08-19 - Add CSP meta tag to Next.js static export
**Vulnerability:** Missing Content Security Policy (CSP) security headers.
**Learning:** Next.js static exports do not support 'headers' in 'next.config.js'. Therefore, security headers like CSP must be implemented using a '<meta httpEquiv="Content-Security-Policy" ...>' tag within the application's root '<Head>'.
**Prevention:** Remember to use the '<meta>' tag pattern for Next.js apps using 'next export' and avoid relying on 'next.config.js' for header configurations.
