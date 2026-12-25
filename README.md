# LogiCore

**Open-source transport and fleet management for Indian road logistics, built on Frappe & ERPNext v16.**

LogiCore is a Frappe app that covers the complete lifecycle of road freight operations: trip management, fleet maintenance, driver payroll, vendor payments, customer billing, POD collection, and operations dashboards. It installs alongside ERPNext, HRMS and India Compliance and uses their Company, Customer, Supplier, Vehicle, Driver and Employee records.

---

## Problem Statement

ERPNext has no transport-management module suited to Indian road freight. Logistics operators end up tracking trips in spreadsheets next to ERPNext and reconciling them by hand. LogiCore closes that gap with:

- A Trip record that follows the job from creation through POD, billing and payment
- Indian-specific business rules (TDS on vendor freight, April FY, INR formatting, 10-digit phone validation)
- A custom RBAC layer that exposes field-level permissions without custom development per customer
- Automated POD collection via PDF upload and OCR matching

---

## Why It Matters for the Open-Source Ecosystem

- Fills a gap: no open-source ERPNext/Frappe app is known to us that covers the full trip workflow for Indian road freight.
- Built on the standard Frappe stack and works alongside ERPNext, HRMS and India Compliance rather than forking them.
- Encodes India-specific rules (April–March financial year, TDS on vendor freight, INR formatting) that general-purpose transport software lacks.
- MIT licensed, with contributing, security and code-of-conduct documents.

---

## Key Features

| Area | Capabilities |
|------|-------------|
| **Trip Management** | Trip status and POD status tracking, detention calculation, LR and e-way bill numbers, billing and payment details |
| **Fleet Management** | Fuel & KPL tracking, repairs, tyres, batteries, service logs, compliance renewals, vehicle finance & EMI |
| **Driver & Staff** | Custom payroll with earnings/deductions, attendance, driver documents, next-of-kin |
| **POD Import** | Batch PDF upload, OCR text extraction, Ghostscript compression, trip auto-matching |
| **Amazon Integration** | CSV bulk import of Amazon trips with rate lookup from Business Format |
| **Vendor Payments** | Freight payment against trips with TDS calculation |
| **Customer Billing** | Receipt with trip-level allocation and business format rate rules |
| **Bank Reconciliation** | Statement parsing (ICICI/HDFC CSV), auto-matching against vendor payments and receipts |
| **Dashboards** | Real-time operations cards, fleet KPIs, trip volume charts, compliance status |
| **Custom RBAC** | LogiCore User Group — field-level permissions per role, auto-synced to Frappe Custom DocPerm |
| **Telegram Bot** | Driver notifications and status updates via Telegram |
| **Alerts** | Configurable alert rules with email and in-app notifications |

---

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Frappe](https://frappeframework.com/) v16 |
| ERP Integration | [ERPNext](https://erpnext.com/) v16 + [HRMS](https://github.com/frappe/hrms) + [India Compliance](https://github.com/resilient-tech/india-compliance) |
| Backend | Python 3.14+ |
| Frontend | Frappe Form JS, vanilla JavaScript |
| Database | MariaDB (via Frappe ORM) |
| Background Jobs | Redis + Frappe enqueue |
| PDF Processing | Ghostscript, Tesseract OCR, pdf2image, pytesseract |
| Linting | ruff (Python), eslint + prettier (JS) |

---

## Architecture Overview

```
apps/logicore/
├── logicore/
│   ├── hooks.py               # App wiring: assets, doc_events, install hooks
│   ├── install.py             # after_install + after_migrate handlers
│   ├── utils/                 # Shared business logic (trip_utils, date_utils, etc.)
│   ├── overrides/             # Frappe framework overrides (login redirect, 2FA)
│   ├── patches/               # Database migration patches
│   └── logicore/              # Module root
│       ├── api.py             # 13+ whitelisted REST endpoints
│       ├── doctype/           # 55+ custom DocTypes
│       ├── report/            # Frappe reports
│       ├── print_format/      # Print templates
│       ├── page/              # Custom pages (Fleet Dashboard)
│       └── workspace/         # Frappe workspace definitions
│   public/
│   ├── css/                   # Global and form-level stylesheets
│   └── js/                    # Global JS utilities (LogiCore namespace, session timer)
│   fixtures/                  # Exportable configuration (custom fields, dashboards, etc.)
```

The core pattern is a central **Trip** record with custom RBAC flowing through a `LogiCore User Group` → `Custom DocPerm` sync, so field visibility and write permissions are managed from a single UI without custom Python per role.

---

## Prerequisites

- Frappe Bench ≥ 5.x
- Frappe v16 / ERPNext v16
- HRMS (Frappe)
- India Compliance (`resilient-tech/india-compliance`)
- System packages: `ghostscript`, `poppler-utils`, `tesseract-ocr`, `libzbar0`
- Python 3.14+
- MariaDB 10.6+

---

## Installation

```bash
# 1. Add required apps (if not already installed)
bench get-app hrms
bench get-app https://github.com/resilient-tech/india-compliance

# 2. Get LogiCore
bench get-app https://github.com/Nikunj7943/logicore

# 3. Install on your site
bench --site your-site.local install-app erpnext
bench --site your-site.local install-app hrms
bench --site your-site.local install-app india_compliance
bench --site your-site.local install-app logicore
```

The `install.py` `after_install` hook installs system packages (Ghostscript, Tesseract, Poppler), seeds required master data, and creates default Email Templates automatically.

---

## Configuration

After installation:

1. **Company setup** — configure your Company in ERPNext with the correct GST details.
2. **Trip Settings** — go to LogiCore → Trip Settings to configure field visibility per trip type, status colours, and billing cycle defaults.
3. **Business Format** — create Business Format records to define freight rate matrices and billing rules per customer segment.
4. **LogiCore User Groups** — configure roles and field-level permissions via LogiCore → LogiCore User Group.
5. **Telegram Bot** (optional) — paste your bot token in LogiCore → Telegram Bot Settings; the webhook is registered automatically.

---

## Usage

The primary workflow:

```
Create Trip → Assign LR No → Dispatch → Arrival → Upload POD → Bill Customer → Receive Payment
                                                      ↑
                                           (Trip POD Import V2)
```

Vendor payment flows separately:
```
Trip Completed → Vendor Payment (with TDS) → Account Ledger → Bank Reconciliation
```

Fleet operations run in parallel:
```
Fuel Fill-up → Repair Expense → Compliance Renewal → Service Log → Fleet Dashboard
```

---

## Testing

```bash
# Run all app tests
bench run-tests --app logicore

# Run the Trip form's JavaScript tests (from the app folder)
node --test logicore/tests/js/*.test.js

# Run tests for a specific DocType
bench run-tests --doctype Trip

# Run a specific test module
bench run-tests --module logicore.utils.test_bank_reconciliation_utils
```

Tests use Frappe's `IntegrationTestCase` and require a running site with the app installed.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide. Quick start:

```bash
cd apps/logicore
pre-commit install
```

Pre-commit runs `ruff`, `eslint`, and `prettier` on every commit.

---

## Security

Please report security vulnerabilities privately. See [SECURITY.md](SECURITY.md).

---

## Roadmap

- [ ] GST Sales Invoice from trips, and receipts and payments posted to ERPNext accounts
- [ ] LR (consignment note) print with consignor and consignee
- [ ] E-way bill generation (lookup is already available)
- [ ] GPS/telematics data import
- [ ] Mobile app for drivers (POD capture)
- [ ] Multi-currency support
- [ ] Public REST API with token authentication
- [ ] Docker-based development environment

---

## License

[MIT](LICENSE) — Copyright (c) LogiCore Contributors
