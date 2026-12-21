frappe.listview_settings["Service Logs"] = Object.assign(
	frappe.listview_settings["Service Logs"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "Service Logs", fieldname: "voucher_date", label: "Voucher Date" });
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "Service Logs", fieldname: "voucher_date" });
		},
	}
);
