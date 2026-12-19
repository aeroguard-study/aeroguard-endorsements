"""Build one student's progress record (JSON-ready dict) from normalized FlightReady evaluations.

Record shape (the page reads exactly this):
{"email", "name", "class", "updated" (ISO8601),
 "items": [{"title", "status": "complete"|"missing", "date": str|None}],
 "exams": [{"title", "score": float|None, "date": str}]}  # newest first, max 10
"""
from datetime import datetime


def build_record(user: dict, class_name: str, evaluations: list, now: datetime) -> dict:
    items = [
        {"title": e["title"],
         "status": "complete" if e.get("completed_at") else "missing",
         "date": e.get("completed_at")}
        for e in evaluations
    ]
    exams = sorted(
        ({"title": e["title"], "score": e.get("score"), "date": e["completed_at"]}
         for e in evaluations if e.get("kind") == "exam" and e.get("completed_at")),
        key=lambda x: x["date"], reverse=True)[:10]
    return {
        "email": user["email"].strip().lower(),
        "name": user["name"],
        "class": class_name,
        "updated": now.isoformat(),
        "items": items,
        "exams": exams,
    }
