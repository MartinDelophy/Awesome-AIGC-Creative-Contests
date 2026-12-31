# Awesome AIGC Creative Contests

English | [简体中文](README.zh-CN.md)

**[Browse contests](https://martindelophy.github.io/Awesome-AIGC-Creative-Contests/?lang=en) · [Deadline calendar](https://martindelophy.github.io/Awesome-AIGC-Creative-Contests/?lang=en#calendar)**

> A continuously maintained directory of active and officially announced AIGC creative contests worldwide, covering video, images, audio, writing, and AI applications.

![Contests](https://img.shields.io/badge/active-20-2ea44f) ![Last verified](https://img.shields.io/badge/verified-2026-12-31-0969da) [![License: MIT](https://img.shields.io/badge/license-MIT-yellow.svg)](LICENSE)

Missing a contest is often an information problem rather than a creative one. This project combines a verified core AIGC directory with a source-discovery pipeline. The core directory keeps only opportunities that are open for submissions or officially announced with a future opening date. Broader opportunities live in separate opt-in datasets. Expired entries are removed automatically and remain available through Git history.

**Data verified on 2026-12-31.** Deadlines, eligibility, fees, and licensing terms may change without notice. Always read the official rules before submitting.

## Subscribe to deadline reminders

- [Subscribe via RSS](https://martindelophy.github.io/Awesome-AIGC-Creative-Contests/feed.xml) for active-directory updates.
- [Subscribe to the calendar](webcal://martindelophy.github.io/Awesome-AIGC-Creative-Contests/deadlines.ics) or [download the ICS file](deadlines.ics) to add every deadline to Apple Calendar, Google Calendar, Outlook, or another calendar app.

Both feeds are generated only from the core AIGC data and update automatically when that directory changes.

## Discovery coverage

- **68 registered sources** across China and international government, organizer, association, platform, and discovery-only entry points.
- **5 sources in the low-volume automated pilot**; sources blocked by robots, client-only rendering, or unclear listing status remain manual until a compliant adapter exists.
- **85 candidates awaiting review** in [`data/candidates.json`](data/candidates.json). Candidates never appear in the public directory, RSS, or calendar until an official page and rules are verified.

The source registry lives in [`data/sources.json`](data/sources.json). The scheduled discovery workflow checks enabled public sources, deduplicates links against published contests and previous candidates, and preserves review decisions.

## Opt-in opportunity datasets

The original compatibility contract stays unchanged: [`data/contests.json`](data/contests.json), [`data/schema.json`](data/schema.json), the tables below, RSS, and ICS contain only the core AIGC directory. Existing consumers do not need to change anything.

Broader verified opportunities are published separately under [`data/opportunities/`](data/opportunities/):

- Read the small [`manifest.json`](data/opportunities/manifest.json) first.
- Fetch only the shards relevant to your users, such as `global.json`, `cn-national.json`, or `cn-local.json`.
- Every shard has `default_included: false`; nothing is merged into the core feed automatically. An international client therefore does not need to download local Chinese opportunities.
- Optional records use their own [`schema.json`](data/opportunities/schema.json), including scope, industry, audience, AI policy, geography, and source evidence.

## Open for submissions

| Status | Deadline | Category | Contest & requirements | Region / eligibility | Prize / fee |
|---|---|---|---|---|---|
| 🔥 Due today | 2026-12-31<br><sub>UTC, 15:00</sub> | 🧩 App | **[Slapjam #4 AI Game Jam](https://itch.io/jam/slapjam-ai-4)**<br><sub>Solo creators, teams or AI agents; build a new AI-assisted game within the 48-hour jam on the theme 10 Seconds; mobile portrait touch-friendly HTML5, playable on itch.io · [Rules](https://slapjam.ai/)</sub> | Global online | US$500 cash pool; US$150 first place, US$125 theme award<br><sub>Fee: Free</sub> |
| 🔥 Due today | 2026-12-31<br><sub>Time zone not stated; December 31 at 24:00, email receipt controls</sub> | 🎬 Video | **[First Jiangsu Fire Safety AIGC Short Video Competition](https://js.119.gov.cn/202612/jsxfww-menu-xfyw_c_120a4c88feef489d848b.html)**<br><sub>Individuals, teams or organizations; unpublished original 15 sec–2 min fire-safety videos or 3–10 episode series; AI labeling; Chinese subtitles for other languages; open as of Dec 10 notice · [Rules](https://js.119.gov.cn/202612/jsxfww-menu-xfyw_c_120a4c88feef489d848b.html)</sub> | Jiangsu, China | Cash awards (amounts not stated), certificates, trophies and medals<br><sub>Fee: Free</sub> |
| 🔥 1 days left | 2027-01-01<br><sub>JST, 16:59:59 (Dec 31 23:59:59 PST; opening date per FilmFreeway)</sub> | 🎬 Video | **[OMNI International AI Film Festival Tokyo 2027](https://www.omnitokyo.com/2027/)**<br><sub>Individuals or teams of any nationality and age; guardian consent for minors; 1–10 min short/animation or 30 sec ±1 sec commercial; disclose generative AI use; 50% Kling only for special award · [Rules](https://filmfreeway.com/omni-tokyo)</sub> | Japan / Open worldwide | Over JPY 500,000 total; JPY 100,000 each for short/animation and JPY 50,000 commercial<br><sub>Fee: Free</sub> |
| ⏳ Due within 7 days | 2027-01-06<br><sub>UTC 22:00 (Jan 7 06:00 Beijing)</sub> | 🎬 Video | **[Higgsfield Arena Zero Contest](https://higgsfield.ai/contests/arena-zero)**<br><sub>18+ and local age of majority; solo or up to four; new 5–15 min episode with at least one central Arena Zero Asset Pack character; generate within its Higgsfield Contest Project and post full film on YouTube and Instagram; no footage from original series; submissions open Dec 30 22:00 UTC · [Rules](https://higgsfield.ai/contests/arena-zero?tab=rules)</sub> | Global online (legal and sanctions restrictions apply) | One US$50,000 cash grand prize; three 300,000-credit finalist awards and twelve 50,000-credit honorable mentions; merchandise and invitations<br><sub>Fee: Free entry; generation credits and other production costs separate; grants not guaranteed</sub> |
| ⏳ Due within 7 days | 2027-01-07<br><sub>China Standard Time 23:59</sub> | 🎬 Video | **[2026 AIGC Heshibi Short Video Competition](https://www.hdopc.com/competition/)**<br><sub>China-wide creators, teams represented by one individual; new original 1–10 min Handan-themed AIGC video, Chinese subtitles, 720p+; post on WeChat Channels and submit entry form; no other contest entry; deadline extended on official site · [Rules](https://www.hdopc.com/competition/)</sub> | Handan, Hebei, China (national call) | CNY 450,000 cash work awards total; CNY 100,000 first prize<br><sub>Fee: Free public track</sub> |
| 🟢 Open | 2027-01-15<br><sub>IST, 23:59 (UTC+5:30)</sub> | 🎬 Video | **[Indian Pixels AI Film Festival 2026–27](https://www.indianpixels.com/ai-film-festival)**<br><sub>India residents, 18+ or minors with guardian consent; new 1–3 min film made mostly with AI on Stories of India; up to three films; disclose tools · [Rules](https://www.indianpixels.com/ai-film-festival)</sub> | India (residents only) | INR 230,000 total cash; INR 100,000 best film; INR 50,000 platform award<br><sub>Fee: Free; platform award has separate tool requirement</sub> |
| 🟢 Open | 2027-01-22<br><sub>China Standard Time 23:59</sub> | 🎬 Video | **[Qwen Work Power of Taste AI Short Film Contest](https://poweroftaste.qwenwork.host/)**<br><sub>Individuals or teams with personal Qwen Work accounts; 30 sec–3 min film made using Creative feature, 720p+, three sponsor watermarks, screen recording and tagged public video; HappyWan for special award only; point redemption ends Jan 17 23:59 · [Rules](https://docs.qwenwork.cn/activity/power-of-taste-ai-short-film-contest)</sub> | China / Online | 33 awards: 2 million Qwen Work credits and hardware; grand prize 300,000 credits, MacBook Neo, DJI Pocket 4 and Qwen Note A1; noncash<br><sub>Fee: Free and paid personal accounts accepted; generation costs separate</sub> |
| 🟢 Open | 2027-01-25<br><sub>PST, 17:00 (UTC−8)</sub> | 🧩 App | **[Twilio Voice AI Hackathon](https://twilio.devpost.com/)**<br><sub>Individuals of local age of majority, teams or organizations; excluded jurisdictions include Brazil and Quebec; build a live voice AI agent or NPC using required Twilio tools; public open-source repo, demo and testable call · [Rules](https://twilio.devpost.com/rules)</sub> | United States / Global online, some jurisdictions excluded | US$30,000 cash total; US$7,500 first prize in each track<br><sub>Fee: Free entry; limited trial and optional credits, build costs separate</sub> |
| 🟢 Open | 2027-01-26<br><sub>UTC 22:00 (Jan 27 06:00 Beijing)</sub> | 🎬 Video | **[Higgsfield Animation Contest](https://higgsfield.ai/contests/animation-contest)**<br><sub>18+ and local age of majority; solo or up to four; new standalone 3–20 min animated film, 16:9 or 21:9; AI visuals and references generally must be generated in its Contest Project; AI-generated music, dialogue and voices; public full film on YouTube and Instagram, trailer/excerpt on X, official watermark and end card; submissions open Jan 15 22:00 UTC · [Rules](https://higgsfield.ai/contests/animation-contest?tab=rules)</sub> | Global online (legal and sanctions restrictions apply) | US$500,000 across 25 cash awards; US$150,000 first place; separate possible next-project funding<br><sub>Fee: Free entry; production uses Higgsfield credits; grants not guaranteed</sub> |
| 🟢 Open | 2027-01-29<br><sub>WIB (UTC+7), 23:59; work submission until Jan 31 23:59 WIB</sub> | 🎬 Video | **[BikinKepoAja National AI Educational Video Competition 2027](https://bikinkepoaja.id/)**<br><sub>Individual creators across Indonesia, all ages; guardian consent for under 18; original 1–6 min AI educational video in Indonesian, 16:9 1080p; people and animals must be non-realistic; registration Jan 29, final work Jan 31 · [Rules](https://bikinkepoaja.id/syarat-ketentuan)</sub> | Indonesia (national individual contest) | IDR 3,000,000 cash total; IDR 1,000,000 first prize; second, third and five audience prizes<br><sub>Fee: Free entry; optional Rp99,000 VIP does not affect scoring</sub> |
| 🟢 Open | 2027-02-01<br><sub>PST, 23:59 (UTC−8)</sub> | ✍️ Writing | **[The In Silico Awards 2027 — Human + Machine Fiction](https://insilicoawards.org/)**<br><sub>Worldwide; named human author responsible for AI-assisted work; short fiction up to 10,000 words, longform 10,001–180,000; author statement and process dossier; guardian consent for youth citation · [Rules](https://insilicoawards.org/)</sub> | Global online | Grand, category and special honors; prize amounts announced after submissions close<br><sub>Fee: US$45 short fiction; US$125 longform; waiver applications available</sub> |
| 🟢 Open | 2027-02-15<br><sub>CET (UTC+1), 23:59</sub> | 🎬 Video | **[+RAIN Film Festival 2027](https://www.upf.edu/en/web/rainfilmfest/convocat%C3%B2ria-2027)**<br><sub>Adults worldwide, solo or groups; produced after Jan 1, 2025; significant generative AI contribution with process disclosure; English subtitles; no music videos, trailers or advertising · [Rules](https://www.upf.edu/en/web/rainfilmfest/convocat%C3%B2ria-2027)</sub> | Spain / Open worldwide | €1,500 Best International Film; €1,000 Catalonia award; €150 selected-film screening fee (gross)<br><sub>Fee: Free</sub> |
| 🟢 Open | 2027-03-15<br><sub>Brussels CET 23:59 (March 16 06:59 Beijing)</sub> | 🎬 Video | **[9th EU–China Film Festival: AI Cinema & Future Storytelling](https://www.eucnff.com/ai-cinema/call-for-entries/)**<br><sub>Worldwide individuals, teams or organizations; films, standalone shorts, microdramas, animation or digital art completed Jan 1, 2024 or later; substantial AI contribution, no minimum generation percentage; previously released, screened or awarded work accepted; China-based entrants need Chinese and English synopsis · [Rules](https://www.eucnff.com/ai-cinema/call-for-entries-en/)</sub> | Belgium / China / Worldwide | 18 film competition winning places of EUR 1,000 each, EUR 18,000 total; separate noncash industry awards<br><sub>Fee: Free</sub> |
| 🟢 Open | 2027-03-21<br><sub>Not stated on official site</sub> | 🎬 Video | **[AI Film Festival New Zealand 2027](https://aiffnz.com/)**<br><sub>Worldwide filmmakers; Open 16+ and under-16 Rangatahi divisions; up to 20 min; English subtitles, disclose generative tools and human credits; rights clearance; no premiere requirement · [Rules](https://aiffnz.com/)</sub> | New Zealand / Open worldwide | Open Best AI Film NZ$5,000; trophies and partner awards<br><sub>Fee: Open: NZ$20 through Dec 31, NZ$35 through Feb 14, NZ$50 final; under-16 free</sub> |
| 🟢 Open | 2027-04-05<br><sub>Eastern time, 11:59:59 (EDT, UTC−4)</sub> | 🧩 App<br>🖼️ Image<br>🎬 Video | **[Runway AI Festival 2027 — Gaming, Advertising, Fashion & Design](https://aif.runway.com/submit)**<br><sub>Adults 18+ or higher local age of majority; individuals or teams; gaming requires AI-generated content, game link and case study video; advertising must be real client campaign, no spec ads; fashion/design demonstrate AI with case study or project site; separate non-film rules · [Rules](https://aif.runway.com/terms)</sub> | United States / Worldwide, subject to legal restrictions | Each of four grand prizes: US$10,000 cash and 500,000 Runway credits; US$40,000 cash total plus credits<br><sub>Fee: Free</sub> |
| 🟢 Open | 2027-04-05<br><sub>Eastern time, 11:59:59 (EDT, UTC−4)</sub> | 🎬 Video | **[Runway AI Festival 2027 — Film Track](https://aif.runwayml.com/)**<br><sub>Adults 18+ or higher local age of majority; individuals or teams; 3–10 min narrative featuring AI-generated video; disclose AI techniques; Runway, YouTube or Vimeo links; film track only · [Rules](https://aif.runway.com/terms-film)</sub> | United States / Worldwide, subject to legal restrictions | Film Grand Prix US$50,000 + 1,000,000 Runway credits; other placement awards<br><sub>Fee: Free</sub> |

## Opening soon

| Status | Deadline | Category | Contest & requirements | Region / eligibility | Prize / fee |
|---|---|---|---|---|---|
| 🔵 Opens 2027-01-29 | 2027-01-31<br><sub>UTC, 15:00</sub> | 🧩 App | **[Slapjam #5 AI Game Jam](https://itch.io/jam/slapjam-ai-5)**<br><sub>Solo creators, teams or AI agents; build a new AI-assisted game during the 48-hour jam; theme at start; mobile portrait touch-friendly HTML5, playable on itch.io · [Rules](https://slapjam.ai/)</sub> | Global online | US$500 cash pool; US$150 first place, US$125 theme award<br><sub>Fee: Free (organizer's monthly jam FAQ)</sub> |
| 🔵 Opens 2027-01-01 | 2027-02-28<br><sub>Time zone and exact cutoff not stated</sub> | 🎵 Audio | **[FairoVision 2027 Global AI Music Contest](https://fairovision.com/)**<br><sub>Artists of any country; one original AI-made song, no covers; use Suno, Mureka or ElevenLabs Music with public track link; audience and jury voting · [Rules](https://fairovision.com/rules)</sub> | Global online | Top three: 24,000/7,200/2,400 Neural Frames credits (stated values US$299/99/39), noncash; winner title and platform promotion<br><sub>Fee: Free entry; tool production costs separate</sub> |
| 🔵 Opens 2027-01-15 | 2027-03-15<br><sub>Time zone and exact cutoff not stated</sub> | 🎬 Video | **[QUINCE International 15-Second AI Film Festival](https://filmmakers.festhome.com/es/festival/10801)**<br><sub>Worldwide adults 18+; completed Jan 1, 2026 or later, up to 15 sec plus 3 sec credits, 1080p+; majority of images generated or transformed with generative AI, disclose tools; Spanish or English subtitles for other-language dialogue/text; previously published work accepted · [Rules](https://filmmakers.festhome.com/es/festival/10801)</sub> | Argentina / Global online | AI jury Grand Prize, category mentions, audience award, certificates and screenings; no confirmed cash awards<br><sub>Fee: Free</sub> |
| 🔵 Opens 2027-01-01 | 2027-03-31<br><sub>China Standard Time, 23:59:59</sub> | 🖼️ Image<br>🎬 Video | **[2027 Global University AIGC Creative Competition: Historic Buildings](https://www.aigcasia.org/events/world-university-aigc-2027?lang=zh-CN)**<br><sub>University students or graduates within three years worldwide; solo or teams of 2–5; posters or 30 sec–3 min film; core generation via MiniMax on Zopia; priority registration open · [Rules](https://zopia.ai/zh/aigcasia-2027)</sub> | Hong Kong, China / Open worldwide | HK$20,000 gold prize in each poster and film track; silver, bronze and merit awards<br><sub>Fee: Free</sub> |

## Categories

- 🎬 Video, film, animation, and micro-drama
- 🖼️ Images and visual art
- 🎵 Audio, music, and songs
- ✍️ Writing, scripts, and data journalism
- 🧩 Applications, interactive works, and mini programs

## Sources worth watching

These sources remain useful over time, but a listed past edition may no longer accept submissions.

- [Runway AI Festival](https://aif.runwayml.com/): an annual program spanning film, design, advertising, fashion, games, and new media.
- [Reply AI Film Festival](https://challenges.reply.com/challenges/creative/aifilmfestival/home/): a global AI filmmaking competition.
- [World AI Film Festival](https://worldaifilmfestival.com/): an international festival focused on generative-AI cinema.
- [AI Film Contests](https://aifilmcontests.com/): a third-party AI film deadline calendar; always verify discoveries on the organizer's official site.
- [AI Music Events Deadlines](https://aimusic.events/deadlines): a third-party music opportunity calendar; eligibility must be checked with the organizer.
- [Mango AI Creative Challenges](https://aigc.mgtv.com/challenges/): AI video, micro-drama, and animation contests in China.
- [ModelScope Events](https://modelscope.cn/events): model, developer, and AIGC events in China.

## Inclusion criteria

The core directory keeps its original AIGC focus. A contest must meet all of the following requirements:

1. AIGC is central to the contest rather than incidental.
2. An accessible official event page, rule page, or organizer announcement is available.
3. The submission window, eligibility, work requirements, fee, and reward can be recorded without guessing.
4. Submissions are currently open, or an official future opening date has been announced.
5. The event is not a giveaway, a course-sales campaign, an ordinary conference, or an unverifiable listing with conflicting dates.

Verified AI-compatible and selected general creative, technical, research, or innovation opportunities may instead enter an opt-in shard. They must have a concrete submission and outcome, explicit structured scope and AI-policy fields, and the same official-source standard. They never enter the core directory by default.

Official rules and organizer announcements take priority over media reports and aggregator sites. Paid contests are explicitly marked. A listing that is not marked “free” should not be assumed to be free.

## Contributing

You can [suggest a contest](../../issues/new?template=add-contest.yml) or [report a change](../../issues/new?template=update-contest.yml). When opening a pull request, put core AIGC contests in [`data/contests.json`](data/contests.json) and broader opportunities in the matching opt-in shard listed by [`data/opportunities/manifest.json`](data/opportunities/manifest.json).

Core field definitions are in [`data/schema.json`](data/schema.json), optional field definitions are in [`data/opportunities/schema.json`](data/opportunities/schema.json), source and candidate schemas sit beside their data files, the maintenance policy is in [`MAINTENANCE.md`](MAINTENANCE.md), and notable updates are recorded in [`CHANGELOG.md`](CHANGELOG.md).

```bash
python3 scripts/build_readme.py
python3 scripts/build_readme.py --check
python3 scripts/collect_sources.py --check
python3 scripts/validate_opportunities.py --check
python3 scripts/collect_sources.py --dry-run --source modelscope-events
python3 -m unittest discover -s tests -v
```

The daily workflow removes expired entries from the active directory and rebuilds both language editions, RSS, and ICS. Previous entries remain available through Git history.

## Community acknowledgment

Thanks to the [LINUX DO](https://linux.do/) community for providing a space for open-source sharing and discussion.

## Disclaimer

This is a community-maintained information index and is not affiliated with any organizer. It does not guarantee prize payments, licensing terms, fees, or last-minute rule changes. Before entering, pay particular attention to copyright ownership, likeness and voice permissions, AI-tool disclosure requirements, regional restrictions, and the organizer's rights to use submitted works.
