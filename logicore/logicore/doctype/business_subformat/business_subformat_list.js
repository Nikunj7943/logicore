frappe.listview_settings["Business Subformat"] = Object.assign(
	frappe.listview_settings["Business Subformat"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
		},
	}
);
