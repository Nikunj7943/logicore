# Copyright (c) 2026, LogiCore and contributors
# For license information, please see license.txt

import frappe
from frappe.tests import IntegrationTestCase

from logicore.overrides.purchase_invoice import set_default_warehouse


class TestPurchaseInvoiceDefaults(IntegrationTestCase):
	def test_uses_company_default_warehouse(self):
		company = frappe.db.get_value("Company", {}, "name")
		warehouse = frappe.db.get_value("Warehouse", {"company": company, "is_group": 0}, "name")
		frappe.db.set_value("Company", company, "default_warehouse", warehouse)
		doc = frappe.new_doc("Purchase Invoice", company=company)
		doc.set_warehouse = None
		set_default_warehouse(doc)
		self.assertEqual(doc.set_warehouse, warehouse)

	def test_no_company_does_not_fail(self):
		doc = frappe.new_doc("Purchase Invoice")
		doc.company = doc.set_warehouse = None
		set_default_warehouse(doc)
		self.assertFalse(doc.set_warehouse)
