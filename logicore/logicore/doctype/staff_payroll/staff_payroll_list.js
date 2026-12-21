frappe.listview_settings["Staff Payroll"] = Object.assign(
	frappe.listview_settings["Staff Payroll"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "Staff Payroll", fieldname: "payroll_date", label: "Payroll Date" });
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "Staff Payroll", fieldname: "payroll_date" });
		},
	}
);
