def sample_contest():
    """A synthetic contest fixture independent of the rotating live directory."""
    return {
        "id": "example-film-2026",
        "title": "示例 AI 电影节",
        "region": "美国 / 全球开放",
        "categories": ["video"],
        "organizer": "示例主办方",
        "start_date": "2026-09-01",
        "deadline": "2026-09-30",
        "timezone": "UTC",
        "eligibility": "全球开放",
        "fee": "免费",
        "prize": "证书",
        "official_url": "https://example.org/contest",
        "rules_url": "https://example.org/rules",
        "verified_on": "2026-08-26",
        "en": {
            "title": "Example AI Film Festival",
            "region": "United States / Open worldwide",
            "organizer": "Example Organizer",
            "timezone": "UTC",
            "eligibility": "Open worldwide",
            "fee": "Free",
            "prize": "Certificate",
        },
    }


def sample_opportunity():
    contest = sample_contest()
    contest.update({
        "id": "example-opportunity",
        "categories": ["code"],
        "official_url": "https://example.org/opportunity",
        "rules_url": "https://example.org/opportunity/rules",
        "scope": "ai-compatible",
        "opportunity_type": "innovation-challenge",
        "industries": ["ai-ml"],
        "audiences": ["individual", "team"],
        "ai_policy": "allowed",
        "geography": {"event_mode": "online", "eligibility_scope": "unknown"},
        "source_meta": {
            "source_id": "aicrowd-challenges",
            "source_tier": "trusted-platform",
            "first_seen": "2026-08-26",
            "last_checked": "2026-08-26",
            "evidence_urls": ["https://example.org/opportunity"],
        },
    })
    return contest
