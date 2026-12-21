import frappe

OLD = "trip_to_be_billed:      [['release_date_time','is','set'],['bill_nodate','is','not set'],['bill_date','is','not set'],['trip_status','!=','Cancel']],"
NEW = "trip_to_be_billed:      [['release_date_time','is','set'],['lr_no','is','set'],['bill_nodate','is','not set'],['bill_date','is','not set'],['trip_status','!=','Cancel']],"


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
	print("Updated LogiCore Trip Operations block: added lr_no condition to trip_to_be_billed")
