frappe.listview_settings["Trip POD Collection"] = Object.assign(
	frappe.listview_settings["Trip POD Collection"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
		},
	}
);
