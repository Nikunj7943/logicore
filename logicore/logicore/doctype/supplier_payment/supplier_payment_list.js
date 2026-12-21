frappe.listview_settings["Supplier Payment"] = Object.assign(
	frappe.listview_settings["Supplier Payment"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "Supplier Payment", fieldname: "payment_date", label: "Payment Date" });
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "Supplier Payment", fieldname: "payment_date" });
		},
	}
);
