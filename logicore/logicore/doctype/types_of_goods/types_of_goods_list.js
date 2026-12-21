frappe.listview_settings["Types Of Goods"] = Object.assign(
	frappe.listview_settings["Types Of Goods"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
		},
	}
);
