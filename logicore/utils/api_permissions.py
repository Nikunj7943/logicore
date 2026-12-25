# Copyright (c) 2026, LogiCore and contributors
# For license information, please see license.txt
"""Permission guards for whitelisted functions that read or write with raw SQL,
get_all or set_value, none of which check the calling user's permissions."""

import frappe
from frappe import _


def is_allowed(doctype, ptype="read", doc=None):
	"""True if the current user has `ptype` (or, for a tuple, any of them)."""
	ptypes = (ptype,) if isinstance(ptype, str) else ptype
	return any(frappe.has_permission(doctype, p, doc=doc) for p in ptypes)


def require(doctype, ptype="read", doc=None):
	"""Raise PermissionError unless the current user has `ptype` on the doctype/document."""
	if not is_allowed(doctype, ptype, doc):
		frappe.throw(_("You do not have permission to access {0}.").format(_(doctype)), frappe.PermissionError)


def require_any_read(*doctypes):
	"""For helpers shared by several forms: read access to any one of them is enough."""
	if not any(is_allowed(doctype) for doctype in doctypes):
		require(doctypes[0])


def readable_condition(doctype, name_column):
	"""SQL condition limiting `name_column` to records the current user may read.

	Applies User Permissions (e.g. a user restricted to one Branch or Company),
	which hand-written SQL would otherwise ignore. `name_column` must be a
	trusted column name from code, never user input.
	"""
	if not is_allowed(doctype):
		return "1 = 0"

	from frappe.desk.reportview import build_match_conditions

	conditions = build_match_conditions(doctype)
	if not conditions:
		return "1 = 1"
	return f"{name_column} IN (SELECT `tab{doctype}`.name FROM `tab{doctype}` WHERE {conditions})"
