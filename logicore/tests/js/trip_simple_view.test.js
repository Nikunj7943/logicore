// Run: node --test logicore/tests/js/
const test = require("node:test");
const assert = require("node:assert");
const view = require("../../public/js/logicore_trip_simple_view.js");

const data = (fieldname, extra) => ({ fieldname, fieldtype: "Data", ...extra });
const FIELDS = [
	{ fieldname: "tab_trip_info", fieldtype: "Tab Break" },
	data("customer", { reqd: 1 }), data("origin_city"), data("vehicle_no"), data("company"),
	data("vehicle_market"), data("indent_no"), data("must_fill", { mandatory_depends_on: "eval:1" }),
	data("dispatch_date_time"), data("unloading_charge"), data("bill_nodate"), data("total_km", { read_only: 1 }), data("paid_by", { default: "Company" }),
];
const shown = (doc, is_new, own_supplier) => {
	const hidden = view.hidden_fields(FIELDS, doc, { is_new, own_supplier });
	return FIELDS.map((f) => f.fieldname).filter((f) => !hidden.has(f));
};

test("a new trip shows only booking and mandatory fields", () => {
	assert.deepStrictEqual(shown({ company: "C" }, true), ["tab_trip_info", "customer", "origin_city", "vehicle_no", "must_fill"]);
});
test("company appears when it still has to be chosen", () => {
	assert.ok(shown({}, true).includes("company"));
});
test("fields open up as the trip moves on", () => {
	assert.ok(shown({ company: "C" }, false).includes("dispatch_date_time"));
	assert.ok(!shown({ company: "C" }, false).includes("unloading_charge"));
	assert.ok(shown({ dispatch_date_time: "2026-01-01 10:00:00" }, false).includes("unloading_charge"));
	assert.ok(!shown({ dispatch_date_time: "2026-01-01 10:00:00" }, false).includes("bill_nodate"));
	assert.ok(shown({ date_pod_uploaded_on_erp: "2026-01-02" }, false).includes("bill_nodate"));
});
test("anything the user already entered is never hidden", () => {
	assert.ok(shown({ indent_no: "IN-1" }, true).includes("indent_no"));
	assert.ok(!shown({ indent_no: "" }, true).includes("indent_no"));
});
test("zero amounts and calculated values do not count as entered", () => {
	assert.ok(!shown({ unloading_charge: 0 }, true).includes("unloading_charge"));
	assert.ok(!shown({ total_km: 120 }, true).includes("total_km"));
});
test("a default value counts as entered only once it is changed", () => {
	assert.ok(!shown({ paid_by: "Company" }, true).includes("paid_by"));
	assert.ok(shown({ paid_by: "Vendor" }, true).includes("paid_by"));
});
test("own fleet and market vehicles each get their own fields", () => {
	const fleet = (doc, own) => shown(doc, true, own).filter((f) => f.startsWith("vehicle_"));
	assert.deepStrictEqual(fleet({}, "OWN"), ["vehicle_no"]);
	assert.deepStrictEqual(fleet({ vendor: "OWN" }, "OWN"), ["vehicle_no"]);
	assert.deepStrictEqual(fleet({ vendor: "Other" }, "OWN"), ["vehicle_market"]);
});
test("both sets are offered when the company has no own supplier set", () => {
	const fields = shown({ vendor: "Other" }, true, null);
	assert.ok(fields.includes("vehicle_no") && fields.includes("vehicle_market"));
});
test("fields the form does not have are ignored", () => {
	assert.strictEqual(view.hidden_fields([], {}, { is_new: true }).size, 0);
});
