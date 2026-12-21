frappe.listview_settings["Repair Item"] = Object.assign(
	frappe.listview_settings["Repair Item"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
		},
	}
);
