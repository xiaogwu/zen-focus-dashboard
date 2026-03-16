## 2026-02-19 - LocalStorage Data Corruption Handling
**Vulnerability:** Application crash (DoS) when `localStorage` data is corrupted or malformed.
**Learning:** `JSON.parse` throws `SyntaxError` on invalid JSON, which halts execution if not caught.
**Prevention:** Always wrap `JSON.parse` of `localStorage` data in `try...catch` blocks and provide fallback values or clear corrupted data.

## 2026-03-05 - Missing Clickjacking Protection
**Vulnerability:** Application is vulnerable to clickjacking because `frame-ancestors` CSP directive cannot be enforced via HTML `<meta>` tags.
**Learning:** Static sites lacking HTTP response headers for CSP need client-side fallbacks.
**Prevention:** Implement a JavaScript frame-busting script to prevent the page from being embedded in a malicious `iframe`.
