frappe.listview_settings["Amazon trip - Import"] = Object.assign(
	frappe.listview_settings["Amazon trip - Import"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "Amazon trip - Import", fieldname: "import_date", label: "Import Date" });
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "Amazon trip - Import", fieldname: "import_date" });
		},
	}
);
