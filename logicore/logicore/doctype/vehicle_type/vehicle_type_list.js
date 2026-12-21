frappe.listview_settings["Vehicle Type"] = Object.assign(
	frappe.listview_settings["Vehicle Type"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
		},
	}
);
