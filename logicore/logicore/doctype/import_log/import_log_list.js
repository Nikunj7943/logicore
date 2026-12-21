frappe.listview_settings["Import Log"] = Object.assign(
	frappe.listview_settings["Import Log"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "Import Log", fieldname: "started_at", label: "Started At" });
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "Import Log", fieldname: "started_at" });
		},
	}
);
