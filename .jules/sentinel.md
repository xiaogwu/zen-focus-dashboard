## 2026-02-19 - LocalStorage Data Corruption Handling
**Vulnerability:** Application crash (DoS) when `localStorage` data is corrupted or malformed.
**Learning:** `JSON.parse` throws `SyntaxError` on invalid JSON, which halts execution if not caught.
**Prevention:** Always wrap `JSON.parse` of `localStorage` data in `try...catch` blocks and provide fallback values or clear corrupted data.

## 2026-03-04 - Clickjacking Protection
**Vulnerability:** Missing clickjacking protection allows the site to be embedded in malicious iframes.
**Learning:** The `frame-ancestors` Content Security Policy directive is ineffective when defined within an HTML `<meta>` tag; it must be provided through an HTTP response header.
**Prevention:** Use a defense-in-depth approach by configuring `X-Frame-Options` and `Content-Security-Policy` via HTTP headers (e.g., in `serve.json`), and include a client-side frame-busting fallback script in the main JavaScript entry point.
