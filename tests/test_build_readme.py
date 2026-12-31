import importlib.util
import json
import unittest
import xml.etree.ElementTree as ET
from datetime import date
from pathlib import Path


SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "build_readme.py"
SPEC = importlib.util.spec_from_file_location("build_readme", SCRIPT)
build_readme = importlib.util.module_from_spec(SPEC)
assert SPEC.loader
SPEC.loader.exec_module(build_readme)


from tests.contest_fixtures import sample_contest


class BuildReadmeTests(unittest.TestCase):
    def test_repository_data_is_valid(self):
        contests = build_readme.load_contests()
        self.assertIsInstance(contests, list)
        build_readme.validate_contests(contests)
        build_readme.validate_contests([])

    def test_deadline_is_inclusive(self):
        deadline = date(2026, 8, 31)
        self.assertEqual(build_readme.status_label(deadline, deadline), "🔥 Due today")
        self.assertEqual(build_readme.status_label(deadline, deadline, "zh"), "🔥 今天截止")

    def test_cross_midnight_expiration_preserves_organizer_date(self):
        row = sample_contest()
        row["deadline"] = "2026-12-31"
        for zone, day in [
            ("UTC 23:59 (Jan 1 07:59 Beijing)", date(2027, 1, 1)),
            ("Brussels CET 23:59", date(2027, 1, 1)),
            ("IST 23:59 (UTC+5:30)", date(2027, 1, 1)),
            ("EST 23:59", date(2027, 1, 1)),
            ("UTC+8 23:59", date(2026, 12, 31)),
            ("Eastern time, 11:59:59 (EDT, UTC−4)", date(2026, 12, 31)),
            ("Time zone not stated; December 31 at 24:00", date(2026, 12, 31)),
        ]:
            with self.subTest(zone=zone):
                row["en"]["timezone"] = zone
                self.assertEqual(build_readme.last_visible_date(row), day)
        row["en"]["timezone"] = "UTC 23:59 (Jan 1 07:59 Beijing)"
        self.assertEqual(build_readme.visible_contests([row], date(2027, 1, 1)), [row])
        self.assertEqual(build_readme.visible_contests([row], date(2027, 1, 2)), [])
        self.assertIn("Due today", build_readme.render_readme([row], date(2027, 1, 1)))
        self.assertIn("2026-12-31", build_readme.render_readme([row], date(2027, 1, 1)))

    def test_future_contest_uses_upcoming_label(self):
        upcoming = [sample_contest()]
        table = build_readme.render_table(upcoming, date(2026, 8, 26), upcoming=True)
        self.assertIn("🔵 Opens 2026-09-01", table)

    def test_render_omits_expired_contests(self):
        contests = [sample_contest()]
        output = build_readme.render_readme(contests, date(2026, 11, 1))
        self.assertNotIn("Example AI Film Festival", output)
        self.assertIn("Example AI Film Festival", build_readme.render_readme(contests, date(2026, 9, 30)))

    def test_both_readmes_render_full_contest_tables(self):
        contests = [sample_contest()]
        english = build_readme.render_readme(contests, date(2026, 8, 26), "en")
        chinese = build_readme.render_readme(contests, date(2026, 8, 26), "zh")
        self.assertIn("Example AI Film Festival", english)
        self.assertIn("示例 AI 电影节", chinese)
        self.assertIn("美国 / 全球开放", chinese)
        self.assertNotIn("{{SOURCE_COUNT}}", english)
        self.assertIn("registered sources", english)
        self.assertIn("个来源", chinese)

    def test_rejects_unknown_fields(self):
        contests = [sample_contest()]
        contests[0]["unexpected"] = "value"
        with self.assertRaisesRegex(ValueError, "未知字段"):
            build_readme.validate_contests(contests)

    def test_rejects_duplicate_categories(self):
        contests = [sample_contest()]
        contests[0]["categories"] = ["video", "video"]
        with self.assertRaisesRegex(ValueError, "categories 不能重复"):
            build_readme.validate_contests(contests)

    def test_schema_required_fields_match_validator(self):
        schema_path = SCRIPT.parents[1] / "data" / "schema.json"
        schema = json.loads(schema_path.read_text(encoding="utf-8"))
        self.assertEqual(set(schema["items"]["required"]), build_readme.REQUIRED_FIELDS)
        self.assertEqual(set(schema["items"]["properties"]), build_readme.REQUIRED_FIELDS)

    def test_core_rejects_extension_metadata(self):
        contests = [sample_contest()]
        contests[0]["scope"] = "aigc-native"
        with self.assertRaisesRegex(ValueError, "未知字段.*scope"):
            build_readme.validate_contests(contests)

    def test_rss_is_valid_xml_and_contains_active_contests(self):
        contests = [sample_contest()]
        today = date(2026, 8, 26)
        rss = build_readme.render_rss(contests, today)
        root = ET.fromstring(rss)
        self.assertEqual(root.tag, "rss")
        self.assertEqual(len(root.findall("./channel/item")), len(build_readme.visible_contests(contests, today)))

    def test_ics_contains_one_event_per_active_contest(self):
        contests = [sample_contest()]
        today = date(2026, 8, 26)
        calendar = build_readme.render_ics(contests, today)
        self.assertEqual(calendar.count("BEGIN:VEVENT"), len(build_readme.visible_contests(contests, today)))
        self.assertIn("X-WR-CALNAME:AIGC Creative Contest Deadlines", calendar)
        self.assertTrue(calendar.endswith("END:VCALENDAR\r\n"))


if __name__ == "__main__":
    unittest.main()
