frappe.listview_settings["Receipt"] = Object.assign(
	frappe.listview_settings["Receipt"] || {},
	{
		onload(listview) {
			LogiCore.genericExport.attach(listview);
			LogiCore.dateFilterBar.attach(listview, { doctype: "Receipt", fieldname: "payment_date", label: "Payment Date" });
			// See the matching comment in vendor_payment_list.js — this file's
			// Object.assign replaces logicore_import_dialog.js's wrapped onload
			// instead of extending it, so call it directly here too.
			// (setup_list_button itself positions the button next to Export —
			// see logicore_import_dialog.js.)
			if (LogiCore.import && LogiCore.import.setup_list_button) {
				LogiCore.import.setup_list_button(listview);
			}
		},
		refresh(listview) {
			LogiCore.dateFilterBar.refresh(listview, { doctype: "Receipt", fieldname: "payment_date" });
		},
	}
);
