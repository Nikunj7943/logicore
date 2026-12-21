// Copyright (c) 2026, LogiCore and contributors
// For license information, please see license.txt

function logicore_try_parse_json(value, fallback) {
	if (!value) return fallback;
	try {
		return JSON.parse(value);
	} catch (e) {
		return fallback;
	}
}

function logicore_safe_text(value, fallback = "—") {
	if (value === null || value === undefined || value === "") return fallback;
	return String(value);
}

function logicore_fmt_datetime(value) {
	if (!value) return "—";
	try {
		if (frappe.datetime && frappe.datetime.str_to_user) {
			return frappe.datetime.str_to_user(String(value));
		}
	} catch (e) {
		// Fallback to raw value below
	}
	return String(value);
}

function logicore_import_log_inject_style() {
	if (document.getElementById("logicore-import-log-style")) return;
	const style = document.createElement("style");
	style.id = "logicore-import-log-style";
	style.textContent = `
.logicore-til-wrap{display:flex;flex-direction:column;gap:14px;}
.logicore-til-hero{position:relative;overflow:hidden;border-radius:16px;padding:18px 18px 16px;background:linear-gradient(135deg,#0f172a 0%,#1d4ed8 58%,#38bdf8 100%);color:#fff;box-shadow:0 10px 30px rgba(30,64,175,.18);}
.logicore-til-hero:before{content:'';position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:rgba(255,255,255,.08);}
.logicore-til-hero-top{position:relative;display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;}
.logicore-til-title{font-size:20px;font-weight:800;letter-spacing:-.02em;line-height:1.1;margin-bottom:4px;}
.logicore-til-sub{font-size:12px;color:rgba(255,255,255,.78);max-width:760px;}
.logicore-til-hero-status{display:inline-flex;align-items:center;gap:7px;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;}
.logicore-til-hero-status:before{content:'';width:8px;height:8px;border-radius:50%;background:currentColor;}
.logicore-til-hero-status.ok{color:#86efac;}
.logicore-til-hero-status.err{color:#fca5a5;}
.logicore-til-hero-status.warn{color:#fde68a;}
.logicore-til-overview-grid{position:relative;display:grid;grid-template-columns:1.2fr .8fr;gap:12px;margin-top:16px;}
.logicore-til-overview-card{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);border-radius:14px;padding:14px 15px;backdrop-filter:blur(4px);}
.logicore-til-overview-label{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:rgba(255,255,255,.68);margin-bottom:8px;}
.logicore-til-meta-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 14px;}
.logicore-til-meta-item{min-width:0;}
.logicore-til-meta-item .k{font-size:10px;color:rgba(255,255,255,.62);text-transform:uppercase;font-weight:700;margin-bottom:3px;}
.logicore-til-meta-item .v{font-size:13px;font-weight:700;color:#fff;word-break:break-word;}
.logicore-til-file-links{display:flex;flex-direction:column;gap:8px;}
.logicore-til-file-link{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);}
.logicore-til-file-link .name{font-size:12px;font-weight:700;color:#fff;word-break:break-word;}
.logicore-til-file-link a{font-size:11px;font-weight:700;color:#bfdbfe;}
.logicore-til-cards{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;}
.logicore-til-card{background:linear-gradient(180deg,#ffffff 0%,#f8fbff 100%);border:1px solid var(--border-color);border-radius:14px;padding:14px 15px;box-shadow:0 4px 14px rgba(15,23,42,.05);}
.logicore-til-card .lbl{font-size:10px;font-weight:700;text-transform:uppercase;color:var(--text-muted);margin-bottom:5px;}
.logicore-til-card .val{font-size:18px;font-weight:800;color:var(--text-color);}
.logicore-til-panel{border:1px solid var(--border-color);border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 4px 16px rgba(15,23,42,.04);}
.logicore-til-head{padding:12px 14px;background:linear-gradient(180deg,#f8fafc 0%,#f1f5f9 100%);border-bottom:1px solid var(--border-color);font-weight:800;font-size:12px;letter-spacing:.02em;}
.logicore-til-body{padding:14px;}
.logicore-til-table-wrap{max-height:320px;overflow:auto;}
.logicore-til-table{width:100%;border-collapse:collapse;font-size:12px;}
.logicore-til-table th,.logicore-til-table td{padding:8px;border-bottom:1px solid var(--border-color);vertical-align:top;text-align:left;}
.logicore-til-table th{position:sticky;top:0;background:#f8fafc;z-index:1;font-weight:700;}
.logicore-til-pill{display:inline-flex;align-items:center;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;}
.logicore-til-pill.ok{background:#dcfce7;color:#166534;}
.logicore-til-pill.err{background:#fee2e2;color:#991b1b;}
.logicore-til-pill.warn{background:#fef3c7;color:#92400e;}
.logicore-til-pill.muted{background:#f1f5f9;color:#64748b;}
.logicore-til-trip-link{color:var(--primary,#2490ef);font-weight:700;text-decoration:none;}
.logicore-til-trip-link:hover{text-decoration:underline;}
.logicore-til-note{font-size:12px;color:var(--text-muted);}
@media(max-width:900px){.logicore-til-overview-grid{grid-template-columns:1fr;}.logicore-til-meta-grid{grid-template-columns:1fr;}.logicore-til-cards{grid-template-columns:repeat(2,minmax(0,1fr));}}
	`;
	document.head.appendChild(style);
}

function logicore_import_log_hide_native_fields(frm) {
	[
		"template",
		"template_name",
		"company",
		"import_mode",
		"status",
		"uploaded_file",
		"error_file",
		"total_rows",
		"success_rows",
		"failed_rows",
		"created_count",
		"updated_count",
		"skipped_count",
		"started_at",
		"finished_at",
		"imported_by",
		"preview_json",
		"summary_json",
		"row_result_json",
	].forEach(fieldname => frm.toggle_display(fieldname, false));
	["raw_data_section", "stats_section"].forEach(section => frm.toggle_display(section, false));
}

function logicore_import_log_render_overview(frm, summary) {
	const wrapper = frm.get_field("overview_html").$wrapper;
	const statusClass = ["Completed", "Validated"].includes(frm.doc.status)
		? "ok"
		: frm.doc.status === "Completed With Errors" || frm.doc.status === "Failed"
			? "err"
			: "warn";
	const meta = [
		[__("Template"), logicore_safe_text(frm.doc.template_name || frm.doc.template)],
		[__("Company"), logicore_safe_text(frm.doc.company)],
		[__("Import Mode"), logicore_safe_text(frm.doc.import_mode)],
		[__("Imported By"), logicore_safe_text(frm.doc.imported_by)],
		[__("Started At"), logicore_fmt_datetime(frm.doc.started_at)],
		[__("Finished At"), logicore_fmt_datetime(frm.doc.finished_at)],
	];
	const fileRows = [
		frm.doc.uploaded_file ? { label: __("Uploaded File"), url: frm.doc.uploaded_file } : null,
		frm.doc.error_file ? { label: __("Error File"), url: frm.doc.error_file } : null,
	].filter(Boolean);
	wrapper.html(`
		<div class="logicore-til-hero">
			<div class="logicore-til-hero-top">
				<div>
					<div class="logicore-til-title">${frappe.utils.escape_html(frm.doc.template_name || __("Import Log"))}</div>
					<div class="logicore-til-sub">${__("A clean summary of the imported file, mapped template columns, and row-wise outcomes for this import run.")}</div>
				</div>
				<div class="logicore-til-hero-status ${statusClass}">${frappe.utils.escape_html(frm.doc.status || __("Draft"))}</div>
			</div>
			<div class="logicore-til-overview-grid">
				<div class="logicore-til-overview-card">
					<div class="logicore-til-overview-label">${__("Import Details")}</div>
					<div class="logicore-til-meta-grid">
						${meta.map(([k, v]) => `
							<div class="logicore-til-meta-item">
								<div class="k">${k}</div>
								<div class="v">${frappe.utils.escape_html(v)}</div>
							</div>
						`).join("")}
					</div>
				</div>
				<div class="logicore-til-overview-card">
					<div class="logicore-til-overview-label">${__("Files")}</div>
					<div class="logicore-til-file-links">
						${fileRows.length ? fileRows.map(file => `
							<div class="logicore-til-file-link">
								<div>
									<div class="k" style="font-size:10px;color:rgba(255,255,255,.62);text-transform:uppercase;font-weight:700;">${file.label}</div>
									<div class="name">${frappe.utils.escape_html(file.url)}</div>
								</div>
								<a href="${frappe.utils.escape_html(file.url)}" target="_blank">${__("Open")}</a>
							</div>
						`).join("") : `<div class="logicore-til-note" style="color:rgba(255,255,255,.7);">${__("No attached files available.")}</div>`}
					</div>
				</div>
			</div>
		</div>
	`);
}

function logicore_import_log_render_summary(frm, preview, summary, rows) {
	const wrapper = frm.get_field("summary_html").$wrapper;
	const cards = [
		{ label: __("Total Rows"), value: summary.total_rows ?? frm.doc.total_rows ?? 0 },
		{ label: __("Success Rows"), value: summary.success_rows ?? frm.doc.success_rows ?? 0 },
		{ label: __("Failed Rows"), value: summary.failed_rows ?? frm.doc.failed_rows ?? 0 },
		{ label: __("Created"), value: summary.created_count ?? frm.doc.created_count ?? 0 },
		{ label: __("Updated"), value: summary.updated_count ?? frm.doc.updated_count ?? 0 },
	];
	wrapper.html(`
		<div class="logicore-til-wrap">
			<div class="logicore-til-note">${__("Preview and result counters are consolidated here to avoid duplicate values elsewhere on the form.")}</div>
			<div class="logicore-til-cards">
				${cards.map(card => `<div class="logicore-til-card"><div class="lbl">${card.label}</div><div class="val">${card.value}</div></div>`).join("")}
			</div>
		</div>
	`);
}

function logicore_import_log_render_columns(frm, preview) {
	const wrapper = frm.get_field("preview_columns_html").$wrapper;
	const columns = preview.columns || [];
	const missing = preview.missing_headers || [];
	const duplicates = preview.duplicate_headers || [];
	if (!columns.length) {
		wrapper.html(`<div class="logicore-til-note">${__("No preview column information available.")}</div>`);
		return;
	}
	wrapper.html(`
		<div class="logicore-til-panel">
			<div class="logicore-til-head">${__("Mapped CSV Columns")}</div>
			<div class="logicore-til-body">
				<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
					<span class="logicore-til-pill ${missing.length ? "err" : "ok"}">${__("Missing Headers")}: ${missing.length}</span>
					<span class="logicore-til-pill ${duplicates.length ? "err" : "ok"}">${__("Duplicate Headers")}: ${duplicates.length}</span>
					<span class="logicore-til-pill ok">${__("Matched Headers")}: ${preview.matched_headers || 0}</span>
				</div>
				<div class="logicore-til-table-wrap">
					<table class="logicore-til-table">
						<thead>
							<tr>
								<th>${__("No")}</th>
								<th>${__("CSV Header")}</th>
								<th>${__("Field")}</th>
								<th>${__("Field Type")}</th>
								<th>${__("Required")}</th>
							</tr>
						</thead>
						<tbody>
							${columns.map((col, idx) => `
								<tr>
									<td>${idx + 1}</td>
									<td>${frappe.utils.escape_html(col.csv_header || "")}</td>
									<td>${frappe.utils.escape_html(col.fieldname || "")}</td>
									<td>${frappe.utils.escape_html(col.fieldtype || "")}</td>
									<td>${col.required ? __("Yes") : __("No")}</td>
								</tr>
							`).join("")}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	`);
}

function logicore_import_log_render_rows(frm, rows, targetDoctype) {
	const wrapper = frm.get_field("row_results_html").$wrapper;
	if (!rows.length) {
		wrapper.html(`<div class="logicore-til-note">${__("No row-level results available yet.")}</div>`);
		return;
	}
	const doctype = targetDoctype || "Trip";
	wrapper.html(`
		<div class="logicore-til-panel">
			<div class="logicore-til-head">${__("Row Results")}</div>
			<div class="logicore-til-body">
				<div class="logicore-til-table-wrap">
					<table class="logicore-til-table">
						<thead>
							<tr>
								<th>${__("Row")}</th>
								<th>${__("Status")}</th>
								<th>${__("Action")}</th>
								<th>${__("Record")}</th>
								<th>${__("Message")}</th>
							</tr>
						</thead>
						<tbody>
							${rows.map(row => {
								const status = row.status || "";
								const pillClass = status === "Success" ? "ok" : status === "Failed" ? "err" : status === "Ignored" ? "muted" : "warn";
								// Support both old key (trip_name) and new key (record_name) for backward compat
								const recordName = row.record_name || row.trip_name || "";
								const recordCell = recordName
									? `<a class="logicore-til-trip-link" href="${frappe.utils.get_form_link(doctype, recordName)}" target="_blank">${frappe.utils.escape_html(recordName)}</a>`
									: "—";
								return `
									<tr>
										<td>${row.row_number ?? ""}</td>
										<td><span class="logicore-til-pill ${pillClass}">${frappe.utils.escape_html(status)}</span></td>
										<td>${frappe.utils.escape_html(row.action || "—")}</td>
										<td>${recordCell}</td>
										<td>${frappe.utils.escape_html(row.message || "")}</td>
									</tr>
								`;
							}).join("")}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	`);
}

frappe.ui.form.on("Import Log", {
	async refresh(frm) {
		try {
			logicore_import_log_inject_style();
			logicore_import_log_hide_native_fields(frm);
			const preview = logicore_try_parse_json(frm.doc.preview_json, {});
			const summary = logicore_try_parse_json(frm.doc.summary_json, {});
			const rows = logicore_try_parse_json(frm.doc.row_result_json, []);

			// Fetch target_doctype from the linked template for dynamic record links
			let targetDoctype = "Trip";
			if (frm.doc.template) {
				try {
					const r = await frappe.db.get_value("Import Template", frm.doc.template, "target_doctype");
					if (r && r.message && r.message.target_doctype) {
						targetDoctype = r.message.target_doctype;
					}
				} catch (e) {
					// fallback to Trip
				}
			}

			logicore_import_log_render_overview(frm, summary);
			logicore_import_log_render_summary(frm, preview, summary, rows);
			logicore_import_log_render_columns(frm, preview);
			logicore_import_log_render_rows(frm, rows, targetDoctype);
		} catch (e) {
			console.error("[LogiCore] Import Log render failed:", e);
			const wrapper = frm.get_field("overview_html").$wrapper;
			wrapper.html(`
				<div style="padding:14px;border:1px solid #fecaca;background:#fef2f2;color:#991b1b;border-radius:12px;font-size:13px;">
					<strong>${__("Import Log UI could not render.")}</strong><br>
					${__("Please refresh once. If it still happens, check browser console for the exact error.")}
				</div>
			`);
		}
	},
});
