# Changelog

All notable changes to LogiCore are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [Unreleased]

### Security
- Payroll, payment, POD, export, bulk import, reconciliation and dashboard functions now check the calling user's permissions, including User Permissions such as a Branch restriction.
- Payroll approval always records the logged-in user as the approver.
- Removed all business documents, bank statements and import datasets from the repository and its entire Git history.
- Removed hardcoded vendor-specific filters from the pending-vendor-freight logic and operations dashboard.
- Replaced real-looking company names, account numbers and contact details in tests and print formats with fictional placeholders.

### Fixed
- Purchase Invoice could not be saved on current ERPNext v16, which moved the default warehouse to Company.
- Driver fuel incentive details and the fleet expense summary used column names that do not exist.
- README and changelog no longer claim ERPNext ledger posting or GST billing, which are not built yet.

### Changed
- Renamed all legacy product-specific acronym identifiers (DocTypes, roles, modules, CSS, JS and fixtures) to neutral LogiCore naming.
- Renamed the Amazon Trip field for the original bill number to `original_bill_no`.
- Renamed `license.txt` to `LICENSE`.

### Added
- `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`, `CODE_OF_CONDUCT.md`.
- GitHub issue templates and a pull request template.

---

## [0.1.0] — Initial public release

### Added
- Trip management with trip and POD status tracking.
- Fleet management: fuel/KPL tracking, repairs, tyres, batteries, service logs, compliance renewals, vehicle finance.
- Driver and staff management: custom payroll, attendance, driver documents.
- POD import (v2): batch PDF upload, OCR matching, Ghostscript compression.
- Amazon Trip bulk import from CSV with Business Format rate lookup.
- Vendor payment with TDS calculation.
- Customer receipt with trip-level allocation.
- LogiCore Bank Reconciliation: CSV statement parsing, auto-matching.
- LogiCore User Group: custom RBAC with field-level permissions auto-synced to Frappe Custom DocPerm.
- Telegram Bot integration for driver notifications.
- Alert engine with configurable rules.
- Operations dashboard with real-time KPI cards.
- Fleet dashboard with expense and compliance charts.
- 18 dashboard charts and 21 KPI number cards.
