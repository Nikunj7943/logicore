frappe.listview_settings["Tyre Expenses"] = Object.assign(
	frappe.listview_settings["Tyre Expenses"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "Tyre Expenses", fieldname: "purchase_date", label: "Purchase Date" });
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "Tyre Expenses", fieldname: "purchase_date" });
		},
	}
);
