## 2026-07-24 - [Add Content Security Policy (CSP) headers]
**Vulnerability:** Missing Content Security Policy (CSP) allowed potentially dangerous inline scripts and external assets to be executed/loaded, increasing Cross-Site Scripting (XSS) risks.
**Learning:** This Next.js project is configured for static export (`next export`), meaning native `headers()` configuration in `next.config.js` is not supported. CSP headers must be added via `<meta httpEquiv="Content-Security-Policy">` within the `<Head>` component.
**Prevention:** Always check if a Next.js project uses static exports when configuring security headers. If `next export` is used, implement headers via meta tags, ensuring 'unsafe-inline' is included where required for frameworks like MUI and Next.js hydration.
