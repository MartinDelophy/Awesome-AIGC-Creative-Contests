# Maintenance policy / 维护说明

This document describes how the active contest directory is kept accurate. 本文说明当前赛事清单的维护与核验方式。

## Maintenance cycle / 维护周期

- A separate discovery workflow runs four low-volume passes per day. It reads `data/sources.json` and writes links only to `data/candidates.json`; it never publishes a contest automatically.
- A scheduled GitHub Actions workflow runs daily in the `Asia/Shanghai` time zone.
- It validates `data/contests.json`, removes entries whose deadline has passed, and regenerates `README.md`, `README.zh-CN.md`, `feed.xml`, and `deadlines.ics`.
- It separately validates and prunes the opt-in shards listed in `data/opportunities/manifest.json`; these records never enter the generated core outputs.
- A Codex scheduled task researches current contests, records its crawl status, and pushes a daily data refresh commit. That commit triggers a second workflow which sends a single-page Chinese WeCom digest of recently verified active and upcoming contests.
- GitHub Pages publishes the generated RSS and ICS files with subscription-friendly content types.
- Pull requests and pushes to `main` run validation, tests, and generated-file consistency checks.
- Expired records remain recoverable through Git history. For explicit organizer times that cross Beijing midnight, the date-based prune retains records through the Beijing closing day; Pages hides records at their computed cutoff. The published organizer calendar date is not changed. Missing or unknown time zones retain the existing date-only convention.

## GitHub Pages / 赛事网站

GitHub Pages serves [the directory](https://martindelophy.github.io/Awesome-AIGC-Creative-Contests/) from the root of `main`. The static site reads `data/contests.json` directly. Visitors can opt in to the additional datasets in Filters. The site links to the existing calendar and RSS feed. Bookmarks stay in the visitor’s browser.

Run `python3 -m http.server 8000 --bind 127.0.0.1` in the repository root and open [the local site](http://127.0.0.1:8000/). Run `node --test tests/site.test.mjs` (Node.js 24; on Node.js 22 use `node --experimental-default-type=module --test tests/site.test.mjs`) to check the directory, deadline logic, media paths and individual calendar exports.

网站直接读取已发布的赛事数据，无需单独构建。每个正式发布赛事（含扩展赛事）必须配有独立、契合主题的 16:9 横向封面和对应静音预览，不能复用其他赛事图片，也不能以无图卡片代替完成的封面。优先使用明确允许再发布的官方宣传图、具备可核实授权的网络图片，或原创视觉作品。第三方图片应在 [封面来源与授权](assets/site/covers/SOURCES.md) 中记录原作品、作者、来源链接、授权条款和修改说明；遵守署名与相同方式共享要求，不将第三方媒体声明为 MIT。未经明确许可的素材不能使用，不盗链、不误称普通配图为官方海报。按稳定赛事 ID 命名同名 WebP（960×540）与静音 MP4（640×360、24 fps、6 秒）置于 `assets/site/covers/`，登记在 `assets/site/catalog.js` 的 `generatedArtwork` 集合中。可运行 `bash scripts/render_contest_cover.sh <赛事ID> <原图路径>` 导出媒体。保留旧版 `artwork` 中已有的独立封面；运行时未知 ID 仍安全显示无图，但站点测试必须拒绝所有已发布的缺图或待补 ID。新增数据及其专属媒体一同提交，通过 Node 站点测试（文件、路径、内容哈希唯一性）后方可发布。待审与已过期赛事无需新增封面。字体与图标许可随文件保存在 `assets/site/fonts/` 和 `assets/site/icons/`。

## Discovery and review / 发现与审核

The repository separates discovery from publication:

1. `data/sources.json` records the source owner, trust tier, geographic and industry coverage, cadence, and collector mode.
2. `scripts/collect_sources.py` checks `robots.txt` and then makes at most one content request per due source, rejects private-network URLs, limits response size, normalizes tracking URLs, and extracts matching links.
3. New links are deduplicated against `data/contests.json`, every opt-in opportunity shard, and earlier candidates. Existing `reviewing` or `rejected` decisions are preserved across later runs.
4. A maintainer or research task verifies the official organizer, dates, eligibility, fee, reward, submission requirements, and AI-use policy.
5. Only then is an AIGC-native record added to `data/contests.json`; AI-compatible or selected general opportunities go to a matching opt-in shard. The next discovery run removes either kind from the candidate queue.

Candidate statuses are `new`, `reviewing`, `accepted`, and `rejected`. `accepted` means the reviewer has approved promotion; it does not make the candidate public by itself. Add a short `review_notes` explanation for rejections or unresolved facts.

## Core and opt-in contracts / 核心与可选数据契约

- `data/contests.json` and `data/schema.json` retain the original core AIGC fields and categories. The generated README tables, RSS, ICS, and WeCom digest read only this file.
- `data/opportunities/manifest.json` is the discovery document for extended datasets. Consumers read it first and fetch only the region shards they need.
- Every manifest entry must keep `default_included: false`. No build or collector may silently merge an optional shard into the core feed.
- `data/opportunities/schema.json` defines the required filtering and provenance fields for optional records. IDs and official URLs must be unique across the core and all shards.
- `scripts/validate_opportunities.py --check` enforces the manifest, record counts, source references, schema boundary, and cross-dataset uniqueness.

This separation lets a client opt into national, local, or global opportunity coverage without forcing unrelated regional data on every user. New high-volume regions may be split into more shards by adding a manifest entry; existing consumers remain unaffected.

Run a single source without changing files:

```bash
python3 scripts/collect_sources.py --dry-run --source modelscope-events
```

Use `enabled: false` and a `manual` collector when a source requires login, returns a captcha, relies entirely on client-side data, mixes open and historical records without a reliable status, or lacks a clearly permitted automated interface. Do not bypass technical restrictions.

## Source tiers / 来源等级

- `official-api`: documented public API from a government body, organizer, or platform.
- `official-page`: official organizer or government page.
- `trusted-platform`: established submission or competition platform; event facts still require checking.
- `discovery-only`: aggregator or secondary index. A candidate from this tier cannot be published until an official organizer source is found.

## WeCom daily digest / 企业微信每日摘要

The `Send WeCom contest digest` workflow is triggered by a pushed `data/**` change whose commit subject begins with `chore(data): daily contest refresh`, or by a manual dispatch. This keeps the Codex task as the single daily scheduler and prevents duplicate notifications. The workflow sorts non-expired contests by `verified_on` in descending order and fits as many recent entries as possible into one message below the [WeCom markdown size limit](https://developer.work.weixin.qq.com/document/path/91770). Equal verification dates retain their order in `data/contests.json`. Each displayed entry includes the title, official and rules links, deadline and time zone, eligibility, and category. A footer links to the complete directory when older entries do not fit, and upcoming contests use a separate status label.

Configure a repository-level Actions secret named `WECOM_WEBHOOK_URL` with the complete group-robot webhook URL. Forks do not inherit this secret, so each repository that runs the workflow must configure its own value. Never put the webhook URL in source code, workflow YAML, test fixtures, commits, or logs.

Preview the exact digest locally without sending it:

```bash
python3 scripts/send_wecom.py --dry-run
python3 scripts/send_wecom.py --dry-run --today 2026-08-26
```

The workflow also supports `workflow_dispatch` for a manual production test after it is present on the repository's default branch.

## Source verification / 信息核验

Official rules and organizer announcements are the preferred sources. Maintainers verify the submission window, time zone, eligibility, work requirements, fee, prize, and official links before accepting an entry. Conflicting dates are not guessed: the entry stays out of the directory until an official source resolves the conflict.

The `verified_on` field records the most recent date on which a maintainer or the Codex research task checked the official sources. Optional datasets—not core records—also require structured opportunity scope, industry, audience, AI policy, normalized geography, and source evidence. Automated research must omit a candidate when its official page does not establish the required facts; it must not guess missing dates or rules. Automation still cannot guarantee that an organizer has not changed its rules, so users should always re-read the official rules before submitting.

## Updating an entry / 更新赛事

1. Edit `data/contests.json` for a core AIGC event, or the matching manifest-listed shard for an optional opportunity; do not edit generated files directly.
2. Follow `data/schema.json` for core records or `data/opportunities/schema.json` for optional records.
3. Run:

   ```bash
   python3 scripts/build_readme.py
   python3 scripts/build_readme.py --check
   python3 scripts/collect_sources.py --check
   python3 scripts/validate_opportunities.py --check
   python3 -m unittest discover -s tests -v
   ```

4. For a core change, commit the regenerated `README.md`, `README.zh-CN.md`, `feed.xml`, and `deadlines.ics`. An optional-only change must leave those core outputs unchanged.
5. Add a notable project-level change to `CHANGELOG.md` when appropriate. Routine contest additions and removals do not require changelog entries because Git history already records them.

## Incident handling / 异常处理

Broken links, early closures, extensions, and material rule changes should be reported through the repository's “赛事变更” Issue form. A confirmed incorrect listing should be corrected or removed promptly. Security issues in the generator should be reported privately to the repository owner through GitHub rather than placed in a public contest-data Issue.

## Release policy / 发布方式

The repository uses continuously updated datasets rather than numbered releases. `main` is canonical. Notable structural and policy changes are recorded in `CHANGELOG.md`; current core AIGC facts live in `data/contests.json`, while opt-in extensions are enumerated by `data/opportunities/manifest.json`.
