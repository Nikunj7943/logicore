frappe.listview_settings["Fuel Urea Expenses"] = Object.assign(
	frappe.listview_settings["Fuel Urea Expenses"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "Fuel Urea Expenses", fieldname: "date", label: "Date" });
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "Fuel Urea Expenses", fieldname: "date" });
		},
	}
);
