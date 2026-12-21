# Contributing to LogiCore

Thank you for considering a contribution to LogiCore. This document describes how to get the development environment running, what the coding standards are, and how the pull request process works.

---

## Code of Conduct

This project follows a [Code of Conduct](CODE_OF_CONDUCT.md). By participating you agree to uphold it.

---

## Getting Started

### 1. Fork and clone

```bash
# Fork on GitHub, then:
git clone https://github.com/<your-username>/logicore.git
```

### 2. Set up a Frappe bench (development)

```bash
bench init frappe-bench --frappe-branch version-16
cd frappe-bench
bench get-app erpnext --branch version-16
bench get-app hrms
bench get-app https://github.com/resilient-tech/india-compliance

# Add your fork of LogiCore
bench get-app logicore /path/to/your/clone
# or
bench get-app logicore https://github.com/<your-username>/logicore

bench new-site dev.localhost --install-app erpnext
bench --site dev.localhost install-app hrms
bench --site dev.localhost install-app india_compliance
bench --site dev.localhost install-app logicore
bench start
```

### 3. Enable pre-commit hooks

```bash
cd apps/logicore
pre-commit install
```

---

## Development Workflow

### After Python changes

```bash
bench --site dev.localhost clear-cache
```

### After DocType JSON changes (schema)

```bash
bench --site dev.localhost migrate
```

### After CSS/JS changes

```bash
bench build --app logicore
```

### Export fixtures after UI changes (dashboards, workspaces, custom fields)

```bash
bench --site dev.localhost export-fixtures --app logicore
```

---

## Coding Standards

### Python

- Use `frappe.db.get_value()` / `frappe.db.get_all()` for reads; `frappe.get_doc()` only when you need the full document.
- Wrap writes in `doc.save()` / `doc.submit()` — never `frappe.db.set_value()` on submitted documents.
- Decorate all server-callable functions with `@frappe.whitelist()` and validate inputs at the top of the function.
- Use `frappe.throw()` for user-facing errors; `frappe.log_error()` for system errors.
- Run `ruff check . && ruff format .` before pushing.

### JavaScript

- Use `frappe.call()` for all server communication — never raw `fetch()`.
- Dynamic field visibility: `frm.set_df_property(field, "hidden", 1)` — no DOM manipulation.
- Bump the `?v=N` cache-bust suffix in `hooks.py` when you change a global CSS or JS asset.
- No `var` — use `const` / `let`.

### General

- Write no comments on obvious code. Comment only non-obvious invariants or workarounds.
- Do not introduce abstractions beyond what the task requires.
- Do not add backward-compatibility shims without a migration path.
- Indian context: INR currency grouping, April–March fiscal year, DD-MM-YYYY display, 10-digit phone numbers.

---

## Pull Request Process

1. Open an issue first for non-trivial changes (new features, design changes).
2. Create a branch off `master`: `git checkout -b feat/short-description`.
3. Make small, focused commits with clear messages.
4. Ensure `pre-commit run --all-files` passes.
5. Ensure `bench run-tests --app logicore` passes (or explain why a test cannot be added).
6. Open a PR against `master` and fill in the PR template.
7. A maintainer will review and may request changes.

---

## Reporting Bugs

Use the [GitHub issue tracker](https://github.com/Nikunj7943/logicore/issues). Include:

- Frappe / ERPNext version
- LogiCore version (from `pyproject.toml`)
- Steps to reproduce
- Expected behaviour vs actual behaviour
- Error output / traceback if available

---

## Security Vulnerabilities

Do **not** open a public issue for security vulnerabilities. See [SECURITY.md](SECURITY.md).
