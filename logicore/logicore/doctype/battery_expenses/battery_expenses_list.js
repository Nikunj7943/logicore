frappe.listview_settings["Battery Expenses"] = Object.assign(
	frappe.listview_settings["Battery Expenses"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "Battery Expenses", fieldname: "purchase_date", label: "Purchase Date" });
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "Battery Expenses", fieldname: "purchase_date" });
		},
	}
);
