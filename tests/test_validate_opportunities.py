import json
import shutil
import sys
import tempfile
import unittest
from datetime import date
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SCRIPTS = ROOT / "scripts"
sys.path.insert(0, str(SCRIPTS))

import build_readme  # noqa: E402
import validate_opportunities  # noqa: E402
from tests.contest_fixtures import sample_contest, sample_opportunity


class OpportunityDatasetTests(unittest.TestCase):
    def test_repository_bundle_is_valid_and_opt_in(self):
        manifest, shards = validate_opportunities.validate_repository(today=date.today())
        self.assertTrue(all(dataset["default_included"] is False for dataset in manifest["datasets"]))
        self.assertEqual(sum(len(records) for _, records in shards.values()),
                         sum(dataset["record_count"] for dataset in manifest["datasets"]))
        self.assertEqual(set(shards), {"global", "cn-national", "cn-local"})

    def test_core_and_extension_use_separate_schemas(self):
        core_schema = json.loads((ROOT / "data" / "schema.json").read_text(encoding="utf-8"))
        extension_schema = json.loads(
            (ROOT / "data" / "opportunities" / "schema.json").read_text(encoding="utf-8")
        )
        self.assertEqual(set(core_schema["items"]["properties"]), build_readme.REQUIRED_FIELDS)
        self.assertEqual(
            set(extension_schema["items"]["required"]),
            build_readme.REQUIRED_FIELDS | build_readme.EXTENDED_FIELDS,
        )

    def test_manifest_rejects_path_traversal(self):
        manifest = json.loads(
            (ROOT / "data" / "opportunities" / "manifest.json").read_text(encoding="utf-8")
        )
        manifest["datasets"][0]["path"] = "../global.json"
        with self.assertRaisesRegex(ValueError, "当前目录下"):
            validate_opportunities.validate_manifest(manifest, today=date.today())

    def test_manifest_rejects_default_inclusion(self):
        manifest = json.loads(
            (ROOT / "data" / "opportunities" / "manifest.json").read_text(encoding="utf-8")
        )
        manifest["datasets"][0]["default_included"] = True
        with self.assertRaisesRegex(ValueError, "必须为 false"):
            validate_opportunities.validate_manifest(manifest, today=date.today())

    def test_record_count_must_match_shard(self):
        with self.copied_bundle() as bundle:
            manifest_path = bundle / "manifest.json"
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            manifest["datasets"][0]["record_count"] += 1
            manifest_path.write_text(json.dumps(manifest, ensure_ascii=False), encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "实际为"):
                validate_opportunities.validate_repository(
                    manifest_path=manifest_path,
                    core_path=ROOT / "data" / "contests.json",
                    sources_path=ROOT / "data" / "sources.json",
                    today=date.today(),
                )

    def test_ids_must_be_unique_across_core_and_shards(self):
        core_record = sample_contest()
        with self.copied_bundle() as bundle:
            global_path = bundle / "global.json"
            sample = sample_opportunity()
            sample["id"] = core_record["id"]
            records = [sample]
            global_path.write_text(json.dumps(records, ensure_ascii=False), encoding="utf-8")
            manifest_path = bundle / "manifest.json"
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            next(item for item in manifest["datasets"] if item["id"] == "global")["record_count"] = 1
            manifest_path.write_text(json.dumps(manifest, ensure_ascii=False), encoding="utf-8")
            core_path = bundle.parent / f"{bundle.name}-core.json"
            self.addCleanup(core_path.unlink)
            core_path.write_text(json.dumps([core_record], ensure_ascii=False), encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "重复 id"):
                validate_opportunities.validate_repository(
                    manifest_path=bundle / "manifest.json",
                    core_path=core_path,
                    sources_path=ROOT / "data" / "sources.json",
                    today=date.today(),
                )

    def test_prune_waits_until_after_beijing_cutoff_day(self):
        with self.copied_bundle() as bundle:
            manifest_path = bundle / "manifest.json"
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            # The fixture simulates Jan 1, independent of the rotating live manifest.
            manifest["updated_on"] = "2026-12-31"
            for dataset in manifest["datasets"]:
                records = []
                if dataset["id"] == "global":
                    row = sample_opportunity()
                    row["deadline"] = "2026-12-31"
                    row["en"]["timezone"] = "UTC 23:59 (Jan 1 07:59 Beijing)"
                    records.append(row)
                (bundle / dataset["path"]).write_text(json.dumps(records), encoding="utf-8")
                dataset["record_count"] = len(records)
            manifest_path.write_text(json.dumps(manifest), encoding="utf-8")
            core_path = bundle.parent / f"{bundle.name}-core.json"
            self.addCleanup(core_path.unlink)
            core_path.write_text("[]", encoding="utf-8")
            args = dict(manifest_path=manifest_path, core_path=core_path,
                        sources_path=ROOT / "data" / "sources.json")
            self.assertEqual(validate_opportunities.prune_expired(today=date(2027, 1, 1), **args), 0)
            self.assertEqual(validate_opportunities.prune_expired(today=date(2027, 1, 2), **args), 1)

    def copied_bundle(self):
        temporary = tempfile.TemporaryDirectory()
        bundle = Path(temporary.name)
        for source in (ROOT / "data" / "opportunities").glob("*.json"):
            shutil.copy2(source, bundle / source.name)

        class BundleContext:
            def __enter__(self):
                return bundle

            def __exit__(self, exc_type, exc, traceback):
                temporary.cleanup()

        return BundleContext()


if __name__ == "__main__":
    unittest.main()
