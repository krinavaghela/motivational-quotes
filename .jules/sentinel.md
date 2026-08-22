## 2026-08-22 - Add Content Security Policy for Next.js Static Export
**Vulnerability:** Missing Content Security Policy (CSP) security headers.
**Learning:** In a Next.js static export project (`next export`), headers configured in `next.config.js` do not work. The correct way to implement CSP is via `<meta httpEquiv="Content-Security-Policy">` in `pages/_app.tsx`. Additionally, MUI requires `'unsafe-inline'` for `style-src`, Next.js hydration needs `'unsafe-inline'` for `script-src`, and external APIs/YouTube require `https:` in `connect-src`, `frame-src`, and `media-src`.
**Prevention:** Always verify if a Next.js project is statically exported before attempting to use `next.config.js` headers, and use meta tags with dynamically toggled `'unsafe-eval'` (only for development) instead.
