# Awesome AIGC Creative Contests

[English](README.md) | 简体中文

**[浏览赛事](https://martindelophy.github.io/Awesome-AIGC-Creative-Contests/?lang=zh) · [查看截止日历](https://martindelophy.github.io/Awesome-AIGC-Creative-Contests/?lang=zh#calendar)**

> 持续更新的国内外 AIGC 创作比赛清单：视频、图像、音频、写作与 AI 应用。

![Contests](https://img.shields.io/badge/active-20-2ea44f) ![Last verified](https://img.shields.io/badge/verified-2026-12-31-0969da) [![License: MIT](https://img.shields.io/badge/license-MIT-yellow.svg)](LICENSE)

错过比赛往往不是能力问题，而是信息没有在正确的时间出现。本项目由“已核验 AIGC 核心清单”和“来源发现管线”组成。核心清单只保留仍可报名或已经官宣、即将开放的 AIGC 机会；更广泛的机会放在独立的可选数据集中。截止条目由自动任务移除，仍可通过 Git 历史查阅。

**数据核验日期：2026-12-31。** 截止时间、参赛资格和授权条款可能临时调整，提交前请再次阅读官方规则。

## 订阅截止提醒

- [订阅 RSS](https://martindelophy.github.io/Awesome-AIGC-Creative-Contests/feed.xml)：获取当前赛事清单更新。
- [订阅日历](webcal://martindelophy.github.io/Awesome-AIGC-Creative-Contests/deadlines.ics) / [下载 ICS](deadlines.ics)：把所有赛事截止日加入 Apple Calendar、Google Calendar、Outlook 等日历应用。

RSS 和 ICS 只由 AIGC 核心数据生成；核心清单更新后，订阅内容会同步更新。

## 来源覆盖

- 已登记 **68 个来源**，包括国内及海外政府部门、主办方、协会、赛事平台和仅用于发现线索的聚合入口。
- 首批有 **5 个来源进入低频自动采集试运行**；遇到 robots 限制、验证码、纯客户端渲染或无法识别开放状态的来源，会保持人工核验，直到有合规的专用适配器。
- [`data/candidates.json`](data/candidates.json) 中有 **85 条待核验候选**。候选在官方页面、规则和截止时间通过核验前，不会进入网站公开清单、RSS 或日历。

来源注册表位于 [`data/sources.json`](data/sources.json)。定时发现任务只检查已启用的公开来源，并与正式赛事及历史候选去重，同时保留人工审核状态。

## 可选扩展数据

原有兼容契约保持不变：[`data/contests.json`](data/contests.json)、[`data/schema.json`](data/schema.json)、下方表格、RSS 和 ICS 只包含 AIGC 核心清单，已有使用者无需改代码。

更广泛但已经核验的机会独立放在 [`data/opportunities/`](data/opportunities/)：

- 先读取体积很小的 [`manifest.json`](data/opportunities/manifest.json)；
- 只按用户需要获取 `global.json`、`cn-national.json` 或 `cn-local.json` 等分片；
- 所有分片均为 `default_included: false`，不会自动并入核心数据。例如面向海外用户的客户端无需下载中国区县级机会；
- 可选记录使用独立的 [`schema.json`](data/opportunities/schema.json)，包含范围、行业、人群、AI 政策、地域和来源证据。

## 正在报名

| 状态 | 截止时间 | 类别 | 赛事与要求 | 地区 / 资格 | 奖励 / 费用 |
|---|---|---|---|---|---|
| 🔥 今天截止 | 2026-12-31<br><sub>UTC 15:00（北京时间23:00）</sub> | 🧩 应用 | **[Slapjam #4 AI 游戏创作赛](https://itch.io/jam/slapjam-ai-4)**<br><sub>个人、团队或自主AI；48小时内用AI制作新游戏，主题10 Seconds；竖屏触控 HTML5 游戏，itch.io 在线可玩 · [规则](https://slapjam.ai/)</sub> | 全球线上 | 现金奖池 US$500；第一名 US$150，主题奖 US$125<br><sub>费用：免费</sub> |
| 🔥 今天截止 | 2026-12-31<br><sub>官网未明确时区；12月31日24时（邮箱记录为准）</sub> | 🎬 视频 | **[首届江苏省消防宣传 AIGC 短视频创作大赛](https://js.119.gov.cn/202612/jsxfww-menu-xfyw_c_120a4c88feef489d848b.html)**<br><sub>个人、团队或单位；原创未公开的消防科普短视频15秒–2分钟或3–10集短剧；AI标注，非中文需中文字幕；12月10日公告已开放 · [规则](https://js.119.gov.cn/202612/jsxfww-menu-xfyw_c_120a4c88feef489d848b.html)</sub> | 中国江苏 | 奖金（金额未公布）、证书、奖杯、奖牌<br><sub>费用：免费</sub> |
| 🔥 1 天内截止 | 2027-01-01<br><sub>日本时间 16:59:59（12月31日23:59:59 PST；开报名日期按 FilmFreeway）</sub> | 🎬 视频 | **[OMNI TOKYO 2027 国际 AI 电影节](https://www.omnitokyo.com/2027/)**<br><sub>个人或团队；不限国籍年龄，未成年需监护人同意；短片/动画1–10分钟，广告30秒±1秒；生成AI须参与并披露，Kling 50%仅专项奖 · [规则](https://filmfreeway.com/omni-tokyo)</sub> | 日本 / 全球开放 | 总奖金超 ¥500,000（日元）；短片/动画各 ¥100,000，广告 ¥50,000<br><sub>费用：免费</sub> |
| ⏳ 7 天内截止 | 2027-01-06<br><sub>UTC 22:00（北京时间1月7日06:00）</sub> | 🎬 视频 | **[Higgsfield Arena Zero 剧集创作赛](https://higgsfield.ai/contests/arena-zero)**<br><sub>18岁以上且达到当地成年年龄；个人或最多4人；用Arena Zero授权角色包中至少一个主要角色创作全新5–15分钟剧集，在Higgsfield Contest Project内生成，YouTube及Instagram公开全片；不得直接使用原剧素材片段；12月30日22:00 UTC开放投稿 · [规则](https://higgsfield.ai/contests/arena-zero?tab=rules)</sub> | 全球线上（法律及制裁限制地区除外） | 大奖独得US$50,000现金；3名决赛奖各30万积分、12名荣誉奖各5万积分；另有实物与活动邀请<br><sub>费用：免费参赛；生成积分及其他制作成本自理，补助不保证</sub> |
| ⏳ 7 天内截止 | 2027-01-07<br><sub>北京时间 23:59</sub> | 🎬 视频 | **[2026 AIGC 和氏璧奖短视频创作大赛](https://www.hdopc.com/competition/)**<br><sub>国内个人、团队（自然人代表报名）；1–10分钟邯郸主题原创新作，使用AIGC、中文字幕、720p以上；发布微信视频号并提交作品表，不得另投其他赛事；官网已延长公开征集 · [规则](https://www.hdopc.com/competition/)</sub> | 中国河北邯郸（全国征集） | 作品奖金合计人民币45万元；一等奖10万元<br><sub>费用：公开赛道免费</sub> |
| 🟢 报名中 | 2027-01-15<br><sub>印度标准时间 23:59（UTC+5:30）</sub> | 🎬 视频 | **[Indian Pixels AI 电影节 2026–27](https://www.indianpixels.com/ai-film-festival)**<br><sub>印度居民；18岁以上或未成年获监护人同意；开赛后原创、主要用AI制作1–3分钟「Stories of India」影片；最多3部；披露工具 · [规则](https://www.indianpixels.com/ai-film-festival)</sub> | 印度（仅印度居民） | 总现金奖 ₹230,000；最佳影片 ₹100,000；平台专项 ₹50,000<br><sub>费用：免费；特定平台奖另有工具要求</sub> |
| 🟢 报名中 | 2027-01-22<br><sub>北京时间 23:59</sub> | 🎬 视频 | **[千问办公 AI 短片灵感赛 Power of Taste](https://poweroftaste.qwenwork.host/)**<br><sub>个人或团队，使用千问办公个人版「创意」制作30秒–3分钟、720p以上短片，三方水印、创作录屏和带话题的公开链接；HappyWan仅专项奖；作品兑换积分至1月17日23:59 · [规则](https://docs.qwenwork.cn/activity/power-of-taste-ai-short-film-contest)</sub> | 中国 / 线上 | 33个名额，共200万千问办公积分及实物；大奖30万积分、MacBook Neo、大疆 Pocket 4、Qwen Note A1；非现金<br><sub>费用：免费及付费个人版均可参赛；生成成本另计</sub> |
| 🟢 报名中 | 2027-01-25<br><sub>PST 17:00（UTC−8）</sub> | 🧩 应用 | **[Twilio Voice AI 黑客松](https://twilio.devpost.com/)**<br><sub>达当地成年年龄个人、团队、机构；规则排除巴西、魁北克等地区；用指定 Twilio 工具构建实时语音 AI 助手或 NPC；公开开源仓库、演示和可测试通话 · [规则](https://twilio.devpost.com/rules)</sub> | 美国 / 全球线上（部分地区除外） | 总现金奖 US$30,000；两赛道各一等奖 US$7,500<br><sub>费用：免费参赛；试用及可选额度有限，制作成本另计</sub> |
| 🟢 报名中 | 2027-01-26<br><sub>UTC 22:00（北京时间1月27日06:00）</sub> | 🎬 视频 | **[Higgsfield 动画创作大赛](https://higgsfield.ai/contests/animation-contest)**<br><sub>18岁以上且达到当地成年年龄；个人或最多4人；新创作3–20分钟独立动画，16:9或21:9；AI视觉及参考原则上须在专属 Contest Project生成，音乐、对白、人声须AI生成；YouTube及Instagram全片、X预告或片段，官方水印和片尾；成片投稿1月15日22:00 UTC开放 · [规则](https://higgsfield.ai/contests/animation-contest?tab=rules)</sub> | 全球线上（法律及制裁限制地区除外） | 25项现金奖共US$500,000；第一名US$150,000；后续项目资助另行筛选<br><sub>费用：免费参赛；制作消耗Higgsfield积分，补助不保证</sub> |
| 🟢 报名中 | 2027-01-29<br><sub>WIB (UTC+7) 23:59；作品提交至1月31日23:59 WIB</sub> | 🎬 视频 | **[BikinKepoAja 印尼全国AI教育视频大赛](https://bikinkepoaja.id/)**<br><sub>印尼全国各年龄个人，18岁以下需监护人同意；用AI制作原创1–6分钟印尼语教育视频，16:9、1080p；人物和动物须非写实；报名1月29日截止，作品1月31日提交截止 · [规则](https://bikinkepoaja.id/syarat-ketentuan)</sub> | 印度尼西亚（全国个人赛） | 总现金 Rp3,000,000；一等奖 Rp1,000,000；二、三等奖及5个人气奖<br><sub>费用：免费；可选VIP Rp99,000，不增加评审分</sub> |
| 🟢 报名中 | 2027-02-01<br><sub>PST 23:59（UTC−8）</sub> | ✍️ 文字 | **[The In Silico Awards 2027 AI 协作小说奖](https://insilicoawards.org/)**<br><sub>全球作者；须有至少一名人类作者负责，AI须参与并披露；短篇至10,000词、长篇10,001–180,000词；附作者声明及创作过程档案；青年奖须监护人同意 · [规则](https://insilicoawards.org/)</sub> | 全球线上 | 大奖、分类奖和特别表彰；奖金金额将在征稿后公布<br><sub>费用：短篇 US$45；长篇 US$125；可申请减免</sub> |
| 🟢 报名中 | 2027-02-15<br><sub>CET（UTC+1）23:59</sub> | 🎬 视频 | **[+RAIN Film Festival 2027](https://www.upf.edu/en/web/rainfilmfest/convocat%C3%B2ria-2027)**<br><sub>全球成年人个人或团队；2025年1月1日后制作，生成AI有实质贡献并说明创作流程；英语字幕；不收MV、预告或广告 · [规则](https://www.upf.edu/en/web/rainfilmfest/convocat%C3%B2ria-2027)</sub> | 西班牙 / 全球开放 | 最佳国际影片 €1,500；加泰罗尼亚影片奖 €1,000；入选影片放映费 €150（均税前）<br><sub>费用：免费</sub> |
| 🟢 报名中 | 2027-03-15<br><sub>布鲁塞尔 CET 23:59（北京时间3月16日06:59）</sub> | 🎬 视频 | **[第九届欧盟中国电影节 AI影像与未来叙事作品竞赛](https://www.eucnff.com/ai-cinema/call-for-entries/)**<br><sub>全球个人、团队及机构；2024年1月1日后完成的电影、独立短片、微短剧、动画或数字艺术；AI实质性参与，无最低生成比例；允许已发行、展映或获奖作品；中国地区报名代表需中英文简介 · [规则](https://www.eucnff.com/ai-cinema/call-for-entries-en/)</sub> | 比利时 / 中国 / 全球开放 | 作品竞赛18个获奖名额各€1,000，共€18,000；产业创新奖另设，无现金<br><sub>费用：免费</sub> |
| 🟢 报名中 | 2027-03-21<br><sub>官网未注明</sub> | 🎬 视频 | **[新西兰 AI 电影节 2027](https://aiffnz.com/)**<br><sub>全球创作者；16岁以上公开组及16岁以下青少年组；最长20分钟，英语字幕、披露生成工具和人类贡献、合法权利；无首映要求 · [规则](https://aiffnz.com/)</sub> | 新西兰 / 全球开放 | 公开组最佳AI影片 NZ$5,000；奖杯及合作伙伴奖<br><sub>费用：公开组：至12月31日 NZ$20、至2月14日 NZ$35、最终 NZ$50；未满16岁免费</sub> |
| 🟢 报名中 | 2027-04-05<br><sub>美国东部时间 11:59:59（EDT, UTC−4）</sub> | 🧩 应用<br>🖼️ 图像<br>🎬 视频 | **[Runway AI Festival 2027 — 游戏、广告、时装与设计赛道](https://aif.runway.com/submit)**<br><sub>18岁以上且达到当地成年年龄；个人或团队；游戏须含AI生成内容并提交可访问链接和案例视频；广告须实际发布并注明客户，不收概念广告；时装和设计须体现AI创作，提供案例或项目网站；各轨独立规则，非电影赛道 · [规则](https://aif.runway.com/terms)</sub> | 美国 / 全球开放（法律限制地区除外） | 四赛道各冠军US$10,000现金及500,000 Runway积分；共US$40,000现金（另有积分）<br><sub>费用：免费</sub> |
| 🟢 报名中 | 2027-04-05<br><sub>美国东部时间 11:59:59（EDT, UTC−4）</sub> | 🎬 视频 | **[Runway AI Festival 2027 — 电影赛道](https://aif.runwayml.com/)**<br><sub>达到当地成年年龄且至少18岁；个人或团队；3–10分钟完整故事，必须含AI生成视频并描述AI使用；可提交 Runway、YouTube、Vimeo 链接；仅电影赛道 · [规则](https://aif.runway.com/terms-film)</sub> | 美国 / 全球开放（法律限制地区除外） | 电影大奖 US$50,000 + 1,000,000 Runway 积分；另有其他名次奖<br><sub>费用：免费</sub> |

## 即将开始

| 状态 | 截止时间 | 类别 | 赛事与要求 | 地区 / 资格 | 奖励 / 费用 |
|---|---|---|---|---|---|
| 🔵 2027-01-29 开放 | 2027-01-31<br><sub>UTC 15:00（北京时间23:00）</sub> | 🧩 应用 | **[Slapjam #5 AI 游戏创作赛](https://itch.io/jam/slapjam-ai-5)**<br><sub>个人、团队或自主AI；48小时内用AI制作新游戏，主题开赛公布；手机竖屏触控 HTML5 游戏，itch.io 在线可玩 · [规则](https://slapjam.ai/)</sub> | 全球线上 | 现金奖池 US$500；第一名 US$150，主题奖 US$125<br><sub>费用：免费（主办方月赛通则）</sub> |
| 🔵 2027-01-01 开放 | 2027-02-28<br><sub>官网未注明时区或具体时刻</sub> | 🎵 音频 | **[FairoVision 2027 全球 AI 音乐大赛](https://fairovision.com/)**<br><sub>全球创作者每人一首原创AI歌曲，不收翻唱；必须使用 Suno、Mureka 或 ElevenLabs Music，提交公开歌曲链接；评审结合听众与评委投票 · [规则](https://fairovision.com/rules)</sub> | 全球线上 | 前三名分别获 Neural Frames 24,000/7,200/2,400积分（标称价值US$299/99/39），非现金；冠军头衔及平台推广<br><sub>费用：免费参赛；工具制作成本另计</sub> |
| 🔵 2027-01-15 开放 | 2027-03-15<br><sub>官网未注明时区或具体时刻</sub> | 🎬 视频 | **[QUINCE 国际15秒AI短片电影节](https://filmmakers.festhome.com/es/festival/10801)**<br><sub>18岁以上全球创作者；2026年1月1日起完成，最多15秒正片加3秒片尾，1080p及以上；大部分画面必须生成或经生成AI转化，披露工具；非西语/英语文字对话需双语之一字幕；已公开作品可投 · [规则](https://filmmakers.festhome.com/es/festival/10801)</sub> | 阿根廷 / 全球线上 | AI评审大奖、分类表彰、观众奖，证书及展映；暂无确认现金奖<br><sub>费用：免费</sub> |
| 🔵 2027-01-01 开放 | 2027-03-31<br><sub>北京时间 23:59:59</sub> | 🖼️ 图像<br>🎬 视频 | **[2027 全球高校 AIGC 创作大赛：历史建筑](https://www.aigcasia.org/events/world-university-aigc-2027?lang=zh-CN)**<br><sub>全球高校在读或毕业三年内青年；个人或2–5人；海报或30秒–3分钟影片，核心生成内容须使用 Zopia 内 MiniMax 模型；优先报名已开 · [规则](https://zopia.ai/zh/aigcasia-2027)</sub> | 中国香港 / 全球开放 | 海报、影片赛道各金奖 HK$20,000，另有银、铜、优异奖<br><sub>费用：免费</sub> |

## 类别说明

- 🎬 视频 / 电影 / 动画 / 微短剧
- 🖼️ 图像 / 视觉艺术
- 🎵 音频 / 音乐 / 歌曲
- ✍️ 文字 / 剧本 / 数据新闻
- 🧩 应用 / 交互作品 / 小程序

## 长期关注入口

这些入口本身长期有效，不代表往届比赛仍可投稿。

- [芒果灵创赛事中心](https://aigc.mgtv.com/challenges/)：国内 AI 视频、微短剧与动漫创作赛事。
- [ModelScope 活动与竞赛](https://modelscope.cn/events)：国内模型、开发与 AIGC 创作活动。
- [Runway AI Festival](https://aif.runwayml.com/)：覆盖电影、设计、广告、时尚、游戏和新媒体的年度赛事。
- [Reply AI Film Festival](https://challenges.reply.com/challenges/creative/aifilmfestival/home/)：面向全球 AI 电影创作者的年度电影节。
- [World AI Film Festival](https://worldaifilmfestival.com/)：以生成式 AI 电影为核心的国际赛事。
- [AI Film Contests](https://aifilmcontests.com/)：第三方 AI 电影赛事日历；发现赛事后仍需回到官网核验。
- [AI Music Events Deadlines](https://aimusic.events/deadlines)：第三方 AI 音乐机会日历；报名条件以主办方为准。

## 收录标准

核心清单继续保持原有 AIGC 定位，一个赛事需要同时满足以下条件：

1. AIGC 是赛事核心，而不是偶然可用的工具；
2. 有可访问的官方主页、规则或主办方公告；
3. 报名窗口、参赛对象、作品要求、费用和奖励都能据实记录；
4. 当前仍可报名，或已官宣且即将开放；
5. 不收录纯抽奖、课程销售、普通会议、无法确认主办方或日期相互冲突的活动。

已经核验的 AI 可辅助赛事，以及部分高价值创意、技术、科研和创新机会，可以进入可选分片。它们必须有明确的提交物和结果，完整填写范围与 AI 政策等结构化字段，并达到相同的官方来源标准；默认不会进入核心清单。

官方规则页优先级高于媒体报道和聚合站。付费比赛会明确标注，未写“免费”的赛事不代表一定免费。

## 一起共创

发现新比赛、延期、规则变化或失效链接时，请[提交赛事](../../issues/new?template=add-contest.yml)或[报告变更](../../issues/new?template=update-contest.yml)。核心 AIGC 赛事写入 `data/contests.json`；其他符合标准的机会写入 manifest 指定的可选分片。提交前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。

核心赛事数据保存在 [`data/contests.json`](data/contests.json)，字段定义见 [`data/schema.json`](data/schema.json)；可选数据及其独立 Schema 位于 [`data/opportunities/`](data/opportunities/)。来源和候选 Schema 与各自数据文件放在同一目录。维护流程见 [`MAINTENANCE.md`](MAINTENANCE.md)，变更记录见 [`CHANGELOG.md`](CHANGELOG.md)。英文和中文 README、RSS 与 ICS 均由核心数据生成：

```bash
python3 scripts/build_readme.py
python3 scripts/build_readme.py --check
python3 scripts/collect_sources.py --check
python3 scripts/validate_opportunities.py --check
python3 scripts/collect_sources.py --dry-run --source modelscope-events
python3 -m unittest discover -s tests -v
```

每天的自动任务会删除已经超过截止日的记录并重建输出。删除是对当前清单的清理，Git 历史仍保留旧数据。

## 社区致谢

感谢 [LINUX DO](https://linux.do/) 社区为开源项目提供交流与分享空间。

## 免责声明

本项目是社区维护的信息索引，不代表任何主办方，也不对奖金发放、版权授权、报名费用或规则临时变化负责。参赛前请特别检查作品版权、肖像与声音授权、AI 工具披露、地区限制和主办方对作品的使用许可。
