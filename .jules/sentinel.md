## 2026-02-19 - LocalStorage Data Corruption Handling
**Vulnerability:** Application crash (DoS) when `localStorage` data is corrupted or malformed.
**Learning:** `JSON.parse` throws `SyntaxError` on invalid JSON, which halts execution if not caught.
**Prevention:** Always wrap `JSON.parse` of `localStorage` data in `try...catch` blocks and provide fallback values or clear corrupted data.

## 2026-03-03 - Missing Clickjacking Protection Headers
**Vulnerability:** Application susceptible to clickjacking attacks due to missing `X-Frame-Options` and `Content-Security-Policy: frame-ancestors` headers.
**Learning:** `frame-ancestors` CSP directive is ineffective when defined within an HTML `<meta>` tag; it must be provided through an HTTP response header. Thus, when relying on `npx serve`, a `serve.json` file is required to properly configure these headers.
**Prevention:** Configure HTTP servers to always include appropriate `X-Frame-Options: DENY` and `Content-Security-Policy: frame-ancestors 'none'` headers. Additionally, implement client-side frame-busting scripts in entry-point JavaScript files as a fallback defense-in-depth measure.
