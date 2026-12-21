import frappe


def execute():
	"""Assign a sequence number to any existing LogiCore Reconciliation Source row
	that doesn't have one yet, in creation order — the field is auto-set on
	insert going forward, but rows created before it existed are left at the
	column default (0)."""
	frappe.reload_doc("logicore", "doctype", "logicore_reconciliation_source")

	rows = frappe.get_all(
		"LogiCore Reconciliation Source",
		filters={"sequence": ["in", (0, None)]},
		fields=["name"],
		order_by="creation asc",
	)
	if not rows:
		return

	next_sequence = (
		frappe.db.sql("select max(sequence) from `tabLogiCore Reconciliation Source`")[0][0] or 0
	) + 1
	for row in rows:
		frappe.db.set_value("LogiCore Reconciliation Source", row.name, "sequence", next_sequence)
		next_sequence += 1
	frappe.db.commit()
