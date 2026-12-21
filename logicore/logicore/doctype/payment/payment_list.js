frappe.listview_settings["Payment"] = Object.assign(
	frappe.listview_settings["Payment"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "Payment", fieldname: "date", label: "Payment Date" });
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "Payment", fieldname: "date" });
		},
	}
);
