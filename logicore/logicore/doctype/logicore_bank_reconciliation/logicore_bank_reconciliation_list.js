frappe.listview_settings["LogiCore Bank Reconciliation"] = Object.assign(
	frappe.listview_settings["LogiCore Bank Reconciliation"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "LogiCore Bank Reconciliation", fieldname: "reconciliation_date", label: "Reconciliation Date" });
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "LogiCore Bank Reconciliation", fieldname: "reconciliation_date" });
		},
	}
);
