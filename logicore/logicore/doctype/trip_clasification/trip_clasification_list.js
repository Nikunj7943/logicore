frappe.listview_settings["Trip Clasification"] = Object.assign(
	frappe.listview_settings["Trip Clasification"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
		},
	}
);
