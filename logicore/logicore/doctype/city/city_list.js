frappe.listview_settings["City"] = Object.assign(
	frappe.listview_settings["City"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
		},
	}
);
