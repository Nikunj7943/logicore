frappe.listview_settings["Compliances"] = Object.assign(
	frappe.listview_settings["Compliances"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "Compliances", fieldname: "issue_date", label: "Issue Date" });
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "Compliances", fieldname: "issue_date" });
		},
	}
);
