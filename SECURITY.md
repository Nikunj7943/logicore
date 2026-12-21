# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| `master` branch | Yes |

Older releases are not actively maintained. Please upgrade to the latest `master` before reporting.

---

## Reporting a Vulnerability

**Do not open a public GitHub issue for security vulnerabilities.**

Send a private report to: **support@logicore.app**

Include in your report:

- A description of the vulnerability and its potential impact
- Steps to reproduce (proof of concept if possible)
- The Frappe / ERPNext / LogiCore versions affected
- Any suggested mitigations

You will receive an acknowledgement within 72 hours. We aim to release a fix within 14 days of a confirmed vulnerability, depending on severity.

---

## Scope

The following are in scope:

- SQL injection via any LogiCore API endpoint or DocType controller
- Authentication bypass or privilege escalation
- Unauthorised access to documents across companies or roles
- Sensitive data exposure via API responses
- Server-side request forgery via file or URL parameters
- Unsafe use of `subprocess` / `os.system` (e.g. Ghostscript path injection)

Out of scope:

- Vulnerabilities in Frappe, ERPNext, or third-party dependencies (report those upstream)
- Self-XSS requiring attacker to already have admin access
- Theoretical risks with no exploitable path

---

## Security Practices in LogiCore

- All server-callable methods are decorated with `@frappe.whitelist()` and validate inputs before use.
- File paths passed to Ghostscript are validated and sanitised before subprocess calls.
- Frappe's permission system (via LogiCore User Group) enforces document-level access control.
- No credentials, API keys, or tokens are hardcoded in source code.
- Background jobs run with the calling user's permission context.
