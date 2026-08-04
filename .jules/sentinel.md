## 2024-08-04 - [Missing Content Security Policy in Static Export]
**Vulnerability:** The Next.js application was missing a Content Security Policy (CSP), leaving it more susceptible to Cross-Site Scripting (XSS) attacks.
**Learning:** Next.js static exports (`next export`) do not support native `headers()` configurations in `next.config.js`. Attempting to add security headers there will fail silently or cause build issues.
**Prevention:** For statically exported Next.js applications, security headers like CSP must be implemented using a `<meta httpEquiv="Content-Security-Policy">` tag within the `<Head>` component in `pages/_app.tsx`.
