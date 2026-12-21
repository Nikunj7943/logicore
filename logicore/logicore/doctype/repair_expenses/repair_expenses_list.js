frappe.listview_settings["Repair Expenses"] = Object.assign(
	frappe.listview_settings["Repair Expenses"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "Repair Expenses", fieldname: "date", label: "Date" });
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "Repair Expenses", fieldname: "date" });
		},
	}
);
