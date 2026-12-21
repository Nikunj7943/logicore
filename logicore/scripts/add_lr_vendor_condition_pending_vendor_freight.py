import frappe

OLD = "pending_vendor_freight: [['total_vendor_freight','<=',0],['trip_status','!=','Cancel']],"
NEW = "pending_vendor_freight: [['lr_no','is','set'],['total_vendor_freight','<=',0],['trip_status','!=','Cancel']],"


def run():
	doc = frappe.get_doc("Custom HTML Block", "LogiCore Trip Operations")
	script = doc.script
	count = script.count(OLD)
	if count != 1:
		print(f"Expected exactly 1 match, found {count}. Aborting without changes.")
		return
	doc.script = script.replace(OLD, NEW)
	doc.save(ignore_permissions=True)
	frappe.db.commit()
	print("Updated LogiCore Trip Operations block: added lr_no + vendor condition to pending_vendor_freight")
