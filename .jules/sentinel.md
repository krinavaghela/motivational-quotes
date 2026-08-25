## 2026-08-25 - [Add Content Security Policy for Static Export]
**Vulnerability:** Missing Content Security Policy (CSP), increasing risk of XSS and data injection.
**Learning:** In a Next.js static export project with Material UI (MUI), CSP must be implemented via `<meta>` tag in `pages/_app.tsx` since `next.config.js` headers are not supported. MUI requires 'unsafe-inline' for styles, and Next.js static export needs 'unsafe-inline' for hydration scripts. Connect-src must allow 'https:' for external APIs.
**Prevention:** Always implement a baseline CSP in new web applications, adapting the deployment mechanism (meta tags vs HTTP headers) to the specific architecture (static export vs server-rendered).
