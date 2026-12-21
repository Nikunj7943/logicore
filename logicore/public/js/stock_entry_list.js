frappe.provide("frappe.listview_settings");
frappe.listview_settings["Stock Entry"] = frappe.listview_settings["Stock Entry"] || {};

frappe.listview_settings["Stock Entry"].onload = function (listview) {
	LogiCore.dateFilterBar.attach(listview, { doctype: "Stock Entry", fieldname: "posting_date", label: "Posting Date" });
};

frappe.listview_settings["Stock Entry"].refresh = function (listview) {
	LogiCore.dateFilterBar.refresh(listview, { doctype: "Stock Entry", fieldname: "posting_date" });
};
