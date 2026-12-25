import frappe
from frappe.tests import IntegrationTestCase


class TestInstall(IntegrationTestCase):
	def test_setup_that_needs_fixtures_runs_on_install(self):
		self.assertIn("logicore.install.after_sync", frappe.get_hooks("after_sync"))

	def test_administrator_can_use_every_mandatory_trip_field(self):
		from logicore.install import after_sync

		frappe.db.delete("Custom DocPerm", {"parent": "Trip", "permlevel": [">", 0]})
		frappe.clear_cache(doctype="Trip")
		after_sync()

		meta = frappe.get_meta("Trip")
		allowed = meta.get_permlevel_access("write", user="Administrator")
		blocked = [df.fieldname for df in meta.fields if df.reqd and df.permlevel not in allowed]
		self.assertEqual(blocked, [])
