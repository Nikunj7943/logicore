// Simple view for the Trip form: one page that starts with the booking fields and
// opens the next ones as the trip moves on.
//
// It only adds a CSS class on top of the form. It never changes a field's `hidden`
// property, so whatever Trip Settings or LogiCore User Group hide stays hidden, and
// "Show all fields" brings back exactly the normal form. A mandatory or already
// filled field is never hidden.
(function (root) {
	const BOOKING = [
		"tcntrip_date", "trip_type", "branch", "customer", "business_format", "tcntrip_no",
		"vehicle_type", "origin_city", "destination_city_1", "vendor", "lr_no",
		"customer_freight", "vendor_freight",
	];
	const OWN_FLEET = ["vehicle_no", "driver", "driver_mobile"];
	const MARKET_FLEET = ["vehicle_market", "driver_market", "driver_mobile_market"];
	const TRANSIT = [
		"lr_date", "types_of_good", "packages", "eway_bill_no", "eway_bill_date", "eway_bill_expiry_date",
		"reach_date_time", "dispatch_date_time", "arrival_date_time", "release_date_time",
		"trip_status", "remarks",
	];
	const DELIVERY = [
		"loading_charge", "loading_charge_payment_by", "unloading_charge", "unloading_charge_payment_by",
		"total_loading_unloading_charge", "total_detention_days", "total_detention_amount",
		"packages_found_short", "packages_found_damage", "pod_status",
	];
	const BILLING = [
		"bill_nodate", "bill_date", "trip_total_amount_billed", "payment_advice_no", "payment_advice_date",
		"utr_no", "total_trip_amount", "amount_to_be_paid_to_vendor", "vendor_payment_details_html",
	];
	// Changing one of these can open the next group of fields.
	const STAGE_FIELDS = ["vendor", "dispatch_date_time", "arrival_date_time", "date_pod_uploaded_on_erp", "bill_nodate"];
	const LAYOUT = new Set(["Tab Break", "Section Break", "Column Break", "Fold", "Heading"]);

	function is_filled(value) {
		if (value === null || value === undefined || value === "") return false;
		if (Array.isArray(value)) return value.length > 0;
		return isNaN(Number(value)) || Number(value) !== 0;
	}

	// Same rule as apply_vendor_field_lock() in trip.js: a vendor other than the
	// company's own supplier means a market vehicle.
	function fleet_fields(vendor, own_supplier) {
		if (!vendor || vendor === own_supplier) return OWN_FLEET;
		return own_supplier ? MARKET_FLEET : OWN_FLEET.concat(MARKET_FLEET);
	}

	function hidden_fields(fields, doc, { is_new, own_supplier } = {}) {
		const show = new Set(BOOKING.concat(fleet_fields(doc.vendor, own_supplier)));
		const add = (list) => list.forEach((f) => show.add(f));
		const billed = doc.date_pod_uploaded_on_erp || doc.bill_nodate;
		if (!doc.company) show.add("company");
		if (!is_new) add(TRANSIT);
		if (doc.dispatch_date_time || doc.arrival_date_time || billed) add(DELIVERY);
		if (billed) add(BILLING);

		const hidden = new Set();
		fields.forEach((df) => {
			if (LAYOUT.has(df.fieldtype) || show.has(df.fieldname)) return;
			if (df.reqd || df.mandatory_depends_on) return;
			const automatic = df.read_only || df.fieldname === "company";
			const value = doc[df.fieldname];
			if (!automatic && is_filled(value) && String(value) !== String(df.default)) return;
			hidden.add(df.fieldname);
		});
		return hidden;
	}

	if (typeof module !== "undefined" && module.exports) {
		module.exports = { hidden_fields, is_filled };
		return;
	}

	const SETTING = "simple_view_off";
	const HIDE = "logicore-simple-hidden";
	const is_on = () => !(frappe.model.user_settings.Trip || {})[SETTING];

	function apply(frm) {
		if (!frm.layout || !frm.fields_dict.customer) return;
		const on = is_on();
		frm.$wrapper.toggleClass("logicore-trip-simple", on);
		frm.$wrapper.find(`.${HIDE}`).removeClass(HIDE);
		render_switch(frm, on);
		if (!on) return;

		// The live docfields say what is mandatory now; the meta says which fields are
		// read-only by design rather than locked for the moment.
		const fields = (frm.meta.fields || []).map((df) => {
			const live = (frm.fields_dict[df.fieldname] || {}).df || df;
			return { ...df, reqd: live.reqd };
		});
		const hidden = hidden_fields(fields, frm.doc, {
			is_new: frm.is_new(),
			own_supplier: frm._logicore_default_supplier,
		});

		// Walk the layout once and also hide columns, sections and tabs left empty.
		let tab, section, column;
		const boxes = [];
		const open_box = (parent, $el) => {
			const box = { parent, $el, used: false };
			boxes.push(box);
			return box;
		};
		fields.forEach((df) => {
			const field = frm.fields_dict[df.fieldname];
			if (df.fieldtype === "Tab Break") {
				const t = (frm.layout.tabs || []).find((x) => x.df.fieldname === df.fieldname);
				tab = open_box(null, t && t.wrapper);
				if (t) t.wrapper.attr("data-simple-title", __(df.label || ""));
				section = column = null;
			} else if (df.fieldtype === "Section Break") {
				section = open_box(tab, field && field.wrapper);
				column = null;
			} else if (df.fieldtype === "Column Break") {
				column = open_box(section, field && field.wrapper);
			} else if (field && field.$wrapper) {
				if (hidden.has(df.fieldname)) {
					field.$wrapper.addClass(HIDE);
				} else if (!field.df.hidden && field.disp_status !== "None") {
					for (let box = column || section || tab; box; box = box.parent) box.used = true;
				}
			}
		});
		boxes.forEach((box) => box.$el && $(box.$el).toggleClass(HIDE, !box.used));
	}

	function render_switch(frm, on) {
		frm.$wrapper.find(".logicore-view-switch").remove();
		const $bar = $('<div class="logicore-view-switch"></div>');
		$("<span></span>").text(on ? __("Showing only the fields needed now") : __("Showing all fields")).appendTo($bar);
		$('<button type="button" class="btn btn-xs btn-default"></button>')
			.text(on ? __("Show all fields") : __("Simple view"))
			.on("click", () => frappe.model.user_settings.save("Trip", SETTING, on ? 1 : 0).then(() => apply(frm)))
			.appendTo($bar);
		frm.$wrapper.find(".form-tabs-list").first().before($bar);
	}

	// trip.js calls this again once Trip Settings and the company's own supplier load.
	root.logicore_trip_simple_view = { apply };

	const events = { refresh: apply };
	STAGE_FIELDS.forEach((f) => { events[f] = apply; });
	frappe.ui.form.on("Trip", events);
})(typeof window !== "undefined" ? window : globalThis);
