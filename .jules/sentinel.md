## 2026-02-19 - LocalStorage Data Corruption Handling
**Vulnerability:** Application crash (DoS) when `localStorage` data is corrupted or malformed.
**Learning:** `JSON.parse` throws `SyntaxError` on invalid JSON, which halts execution if not caught.
**Prevention:** Always wrap `JSON.parse` of `localStorage` data in `try...catch` blocks and provide fallback values or clear corrupted data.

## 2026-03-02 - Clickjacking via frame-ancestors Limitation
**Vulnerability:** Application is vulnerable to clickjacking because `frame-ancestors` directive cannot be enforced via an HTML `<meta>` tag.
**Learning:** CSP headers must be delivered via the server response (e.g. `serve.json` for `npx serve`) instead of inline `<meta>` tags for directives like `frame-ancestors` and `report-uri`.
**Prevention:** Add a `serve.json` configuration file with `X-Frame-Options: DENY` and `Content-Security-Policy: frame-ancestors 'none'` and include a client-side JS fallback `if (window.self !== window.top) { window.top.location = window.self.location; }`.
