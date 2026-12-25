# Copyright (c) 2026, LogiCore and contributors
# For license information, please see license.txt

import frappe
from frappe.permissions import add_permission, update_permission_property
from frappe.tests import IntegrationTestCase

from logicore.logicore import api

OUTSIDER = "logicore-outsider@example.com"
READER = "logicore-reader@example.com"
ROLE = "LogiCore Test Reader"
DT = "logicore.logicore.doctype"

# Every function here must refuse a logged-in user who has no role on the DocType behind it.
GUARDED = [
	("logicore.logicore.api.get_trips", {}),
	("logicore.logicore.api.get_trip", {"trip_name": "PERM-A"}),
	(f"{DT}.trip.trip.reset_pod_status", {"docname": "PERM-A"}),
	(f"{DT}.trip.trip.set_pod_status", {"docname": "PERM-A", "pod_date": "2026-01-01", "pod_type": "Original"}),
	(f"{DT}.trip.trip.delete_pod_files", {"docname": "PERM-A"}),
	(f"{DT}.trip.trip.render_email_template_for_trip", {"template_name": "x", "trip_name": "PERM-A"}),
	(f"{DT}.staff_payroll.staff_payroll.get_driver_fuel_incentive", {"driver": "D", "from_date": "2026-01-01", "to_date": "2026-01-31"}),
	(f"{DT}.staff_payroll.staff_payroll.get_driver_fuel_incentive_details", {"driver": "D", "from_date": "2026-01-01", "to_date": "2026-01-31"}),
	(f"{DT}.staff_payroll.staff_payroll.get_driver_trip_expense_details", {"driver": "D", "from_date": "2026-01-01", "to_date": "2026-01-31"}),
	(f"{DT}.staff_payroll.staff_payroll.get_employee_incentive_details", {"employee": "E", "from_date": "2026-01-01", "to_date": "2026-01-31"}),
	(f"{DT}.staff_payroll.staff_payroll.get_employee_lr_money_details", {"employee": "E", "from_date": "2026-01-01", "to_date": "2026-01-31"}),
	(f"{DT}.staff_payroll.staff_payroll.get_driver_advances", {"driver": "D"}),
	(f"{DT}.staff_payroll.staff_payroll.get_employee_advances", {"employee": "E"}),
	(f"{DT}.staff_payroll.staff_payroll.fetch_employee_details", {"employee": "E"}),
	(f"{DT}.staff_payroll.staff_payroll.fetch_attendance_for_period", {"employee": "E", "from_date": "2026-01-01", "to_date": "2026-01-31", "company": "C"}),
	(f"{DT}.staff_attendance.staff_attendance.get_attendance_employees", {"employee_type": "Driver"}),
	(f"{DT}.payment.payment.get_trip_payment_balance", {"trip_no": "PERM-A", "payment_type": "Loading"}),
	(f"{DT}.payment.payment.get_trip_payments", {"trip_no": "PERM-A"}),
	(f"{DT}.payment.payment.search_trips", {"doctype": "Trip", "txt": "", "searchfield": "name", "start": 0, "page_len": 5, "filters": {}}),
	(f"{DT}.receipt.receipt.get_unreceived_trips", {"customer": "C", "from_date": "2026-01-01", "to_date": "2026-01-31"}),
	(f"{DT}.receipt.receipt.bulk_import_receipts", {"file_url": "/files/x.csv"}),
	(f"{DT}.vendor_payment.vendor_payment.get_unpaid_trips", {"vendor": "V", "from_date": "2026-01-01", "to_date": "2026-01-31"}),
	(f"{DT}.vendor_payment.vendor_payment.bulk_import_vendor_payments", {"file_url": "/files/x.csv"}),
	(f"{DT}.supplier_payment.supplier_payment.get_payment_history", {"purchase_invoice": "P"}),
	(f"{DT}.supplier_payment.supplier_payment.get_unpaid_invoices", {"supplier": "V", "from_date": "2026-01-01", "to_date": "2026-01-31"}),
	(f"{DT}.supplier_payment.supplier_payment.bulk_import_supplier_payments", {"file_url": "/files/x.csv"}),
	(f"{DT}.amazon_trip.amazon_trip.bulk_update_status", {}),
	(f"{DT}.vehicle_finance.vehicle_finance.get_emi_payment_summary", {"vehicle_finance": "VF"}),
	(f"{DT}.fuel_urea_expenses.fuel_urea_expenses.get_vehicle_fuel_history", {"vehicle": "V"}),
	(f"{DT}.alert_settings.alert_settings.get_alert_email_history", {}),
	(f"{DT}.logicore_user_group.logicore_user_group.get_role_permissions", {"group_name": "G"}),
	(f"{DT}.logicore_user_group.logicore_user_group.get_form_bundle", {"group_name": "G"}),
	(f"{DT}.logicore_user_group.logicore_user_group.get_navigation_visibility_config", {"group_name": "G"}),
	(f"{DT}.logicore_user_group.logicore_user_group.get_doctype_field_permission_config", {"doctype": "Trip", "group_name": "G"}),
	("logicore.overrides.trip_export.export_trips_filtered", {}),
	("logicore.overrides.amazon_trip_export.export_amazon_trips_filtered", {}),
	("logicore.utils.bank_reconciliation_utils.get_period_transaction_summary", {"bank_account": "B", "from_date": "2026-01-01", "to_date": "2026-01-31"}),
	("logicore.utils.bank_reconciliation_utils.get_matched_record_table", {"matched_source": "S", "bank_reconciliation": "R"}),
]

# The access each form's user has; enough for every function that form calls.
FORM_ACCESS = {
	"Trip": ("write", "export"),
	"Staff Payroll": (),
	"Staff Attendance": (),
	"Payment": (),
	"Receipt": ("create",),
	"Vendor Payment": ("create",),
	"Supplier Payment": ("create",),
	"Amazon Trip": ("write", "export"),
	"Vehicle Finance": (),
	"Fuel Urea Expenses": (),
	"Alert Settings": (),
	"LogiCore User Group": (),
	"LogiCore Bank Reconciliation": (),
}


def _user(email, roles=()):
	if not frappe.db.exists("User", email):
		frappe.get_doc(
			{"doctype": "User", "email": email, "first_name": email.split("@")[0], "send_welcome_email": 0}
		).insert(ignore_permissions=True)
	# written directly: LogiCore User Group manages role assignment on User save
	frappe.db.delete("Has Role", {"parent": email, "parenttype": "User"})
	for role in roles:
		frappe.get_doc(
			{"doctype": "Has Role", "parent": email, "parenttype": "User", "parentfield": "roles", "role": role}
		).db_insert()
	frappe.clear_cache(user=email)


def _trip(name, branch, freight):
	# some functions under test commit, so a row can outlive an earlier run
	frappe.db.delete("Trip", {"name": name})
	frappe.get_doc(
		{
			"doctype": "Trip",
			"name": name,
			"trip_type": "OTHER",
			"branch": branch,
			"tcntrip_date": "2026-01-10",
			"vendor": f"Vendor {branch}",
			"total_vendor_freight": freight,
			"customer_freight": freight,
		}
	).db_insert()


class TestApiPermissions(IntegrationTestCase):
	@classmethod
	def setUpClass(cls):
		super().setUpClass()
		if not frappe.db.exists("Role", ROLE):
			frappe.get_doc({"doctype": "Role", "role_name": ROLE, "desk_access": 1}).insert(ignore_permissions=True)
		# some functions under test commit, so an interrupted run can leave these behind
		frappe.db.delete("Custom DocPerm", {"role": ROLE})
		frappe.db.delete("User Permission", {"user": ["in", [OUTSIDER, READER]]})
		_user(OUTSIDER)
		_user(READER, [ROLE])
		for branch in ("PERM North", "PERM South"):
			if not frappe.db.exists("Branch", branch):
				frappe.get_doc({"doctype": "Branch", "name": branch, "branch": branch}).db_insert()
		_trip("PERM-A", "PERM North", 1000)
		_trip("PERM-B", "PERM South", 500)

	def tearDown(self):
		frappe.set_user("Administrator")

	def _grant(self, doctype, *ptypes):
		add_permission(doctype, ROLE, 0)
		for ptype in ptypes:
			update_permission_property(doctype, ROLE, 0, ptype, 1, validate=False)
		frappe.clear_cache()

	def test_outsider_is_refused_everywhere(self):
		frappe.set_user(OUTSIDER)
		for method, kwargs in GUARDED:
			with self.subTest(method=method):
				self.assertRaises(frappe.PermissionError, frappe.get_attr(method), **kwargs)

	def test_user_with_form_access_is_never_refused(self):
		for doctype, ptypes in FORM_ACCESS.items():
			self._grant(doctype, *ptypes)
		frappe.set_user(READER)
		for method, kwargs in GUARDED:
			with self.subTest(method=method):
				try:
					frappe.get_attr(method)(**kwargs)
				except frappe.PermissionError:
					self.fail("refused although the user has access to the form")
				except Exception:
					pass  # placeholder arguments; only the permission decision matters here

	def test_outsider_cannot_touch_pod_file(self):
		file_doc = frappe.get_doc(
			{"doctype": "File", "file_name": "perm.txt", "content": b"permission test", "is_private": 1}
		).insert(ignore_permissions=True)
		frappe.set_user(OUTSIDER)
		self.assertRaises(frappe.PermissionError, api.compress_pod_pdf, file_doc.name)
		self.assertRaises(frappe.PermissionError, api.enqueue_compress_pod_pdf, file_doc.name)

	def test_home_widgets_are_empty_not_errors_for_outsider(self):
		frappe.set_user(OUTSIDER)
		self.assertEqual(set(api.get_financial_summary().values()), {0.0})
		self.assertEqual(api.get_vendor_pending_summary(), [])
		self.assertEqual(api.get_trip_other_summary(), [])
		self.assertEqual(set(api.get_trip_operations_summary(trip_type="other").values()) - {0}, set())
		self.assertEqual(api.get_trip_operations_records(self._any_card(), trip_type="other"), [])
		self.assertEqual(set(api.get_vehicle_finance_activity_summary().values()), {0})
		self.assertEqual(api.get_fleet_vehicle_fuel(), [])
		self.assertEqual(api.get_fleet_vehicle_expenses(), [])

	def _any_card(self):
		return next(iter(api._trip_operations_card_conditions("OTHER")))

	def test_reader_sees_all_then_only_own_branch(self):
		self._grant("Trip")
		dates = {"from_date": "2026-01-10", "to_date": "2026-01-10"}
		frappe.set_user(READER)
		names = {r["name"] for r in api.get_trip_other_summary(**dates)}
		self.assertTrue({"PERM-A", "PERM-B"} <= names)
		self.assertTrue(api.get_trip("PERM-A"))

		frappe.set_user("Administrator")
		frappe.get_doc(
			{"doctype": "User Permission", "user": READER, "allow": "Branch", "for_value": "PERM North"}
		).insert(ignore_permissions=True)
		frappe.clear_cache(user=READER)
		frappe.set_user(READER)
		self.assertEqual({r["name"] for r in api.get_trip_other_summary(**dates)}, {"PERM-A"})
		self.assertEqual(api.get_financial_summary(**dates)["total_vendor_freight"], 1000)
		self.assertEqual([r.vendor for r in api.get_vendor_pending_summary(**dates)], ["Vendor PERM North"])
		listing = api.get_trips(**dates)
		self.assertEqual(([r.name for r in listing["data"]], listing["total"]), (["PERM-A"], 1))
		self.assertRaises(frappe.PermissionError, api.get_trip, "PERM-B")

	def test_reader_cannot_change_pod(self):
		self._grant("Trip")
		frappe.set_user(READER)
		from logicore.logicore.doctype.trip.trip import delete_pod_files

		self.assertRaises(frappe.PermissionError, delete_pod_files, "PERM-A")

	def test_payroll_user_needs_only_payroll_access(self):
		self._grant("Staff Payroll")
		frappe.set_user(READER)
		from logicore.logicore.doctype.staff_payroll.staff_payroll import (
			get_driver_advances,
			get_driver_fuel_incentive,
		)

		get_driver_fuel_incentive("D", "2026-01-01", "2026-01-31")
		get_driver_advances("D")

	def test_guarded_queries_run_for_administrator(self):
		period = ("D", "2026-01-01", "2026-01-31")
		from logicore.logicore.doctype.staff_payroll import staff_payroll

		for fn in (
			"get_driver_fuel_incentive",
			"get_driver_fuel_incentive_details",
			"get_driver_trip_expense_details",
			"get_employee_incentive_details",
			"get_employee_lr_money_details",
		):
			with self.subTest(fn=fn):
				getattr(staff_payroll, fn)(*period)
		self.assertIsInstance(api.get_fleet_vehicle_fuel(), list)
		self.assertIsInstance(api.get_fleet_vehicle_expenses(), list)
		self.assertIsInstance(api.get_vehicle_finance_activity_summary("2026-01-01", "2026-01-31"), dict)
		self.assertIsInstance(api.get_trip_operations_records(self._any_card(), trip_type="other"), list)

	def test_import_only_user_passes_the_bulk_import_guard(self):
		from logicore.utils.api_permissions import is_allowed

		self._grant("Receipt", "import")
		frappe.set_user(READER)
		self.assertTrue(is_allowed("Receipt", ("create", "import")))
		self.assertFalse(is_allowed("Receipt", "create"))

	def test_payroll_approver_is_the_session_user(self):
		from unittest.mock import MagicMock, patch

		from logicore.logicore.doctype.staff_payroll import staff_payroll

		doc = MagicMock()
		with patch.object(staff_payroll.frappe, "get_doc", return_value=doc):
			staff_payroll.approve_payroll("X", approved_by="someone.else@example.com")
		self.assertEqual(doc.approved_by, "Administrator")
