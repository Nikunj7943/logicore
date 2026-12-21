frappe.listview_settings["Trip POD Import"] = Object.assign(
	frappe.listview_settings["Trip POD Import"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "Trip POD Import", fieldname: "import_date", label: "Import Date" });
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "Trip POD Import", fieldname: "import_date" });
		},
	}
);
