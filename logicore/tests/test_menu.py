import json
import unittest
from pathlib import Path

import logicore

APP = Path(logicore.__file__).parent
COLUMNS = ("type", "label", "link_type", "link_to", "url", "icon", "child", "collapsible", "keep_closed")


def _rows(items):
	return [tuple(item.get(column) or None for column in COLUMNS) for item in items]


class TestMenu(unittest.TestCase):
	"""Older Frappe v16 releases read the menu from the Workspace Sidebar fixture and newer
	ones from the Sidebar file. Both must hold the same menu."""

	def setUp(self):
		fixture = json.loads((APP / "fixtures" / "workspace_sidebar.json").read_text())
		self.fixture = fixture[0]["items"]
		self.sidebar = json.loads((APP / "logicore/sidebar/logicore/logicore.json").read_text())["items"]

	def test_both_menu_formats_match(self):
		self.assertEqual(_rows(self.fixture), _rows(self.sidebar))

	def test_link_labels_are_unique(self):
		# LogiCore User Group stores hidden menu items by label.
		labels = [item["label"].strip() for item in self.fixture if item["type"] == "Link"]
		self.assertEqual(len(labels), len(set(labels)))
