frappe.listview_settings["Trip Type"] = Object.assign(
	frappe.listview_settings["Trip Type"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
		},
	}
);
