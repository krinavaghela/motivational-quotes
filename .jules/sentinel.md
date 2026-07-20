## 2025-02-14 - Add Content Security Policy to Next.js Static Export
**Vulnerability:** Missing Content Security Policy (CSP) security headers allowing possible XSS execution and unauthorized external connections.
**Learning:** Next.js static exports (`next export`) do not support native `headers()` configuration in `next.config.js`. Therefore, attempting to add security headers in `next.config.js` fails silently on static sites.
**Prevention:** Implement security headers using `<meta http-equiv="Content-Security-Policy">` within the Next.js `<Head>` component when building static sites, ensuring policies are correctly applied.
