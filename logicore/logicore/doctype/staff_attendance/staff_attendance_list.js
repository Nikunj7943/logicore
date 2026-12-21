frappe.listview_settings["Staff Attendance"] = Object.assign(
	frappe.listview_settings["Staff Attendance"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "Staff Attendance", fieldname: "date", label: "Date" });
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "Staff Attendance", fieldname: "date" });
		},
	}
);
