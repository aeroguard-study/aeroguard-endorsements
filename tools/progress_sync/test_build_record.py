from datetime import datetime, timezone
from build_record import build_record

NOW = datetime(2026, 12, 18, 12, 0, tzinfo=timezone.utc)
U = {"email": "  Jane.Doe@AeroGuard.com ", "name": "Jane Doe"}

def ev(title, done=None, score=None, kind="lesson"):
    return {"title": title, "completed_at": done, "score": score, "kind": kind}

def test_complete_and_missing_items():
    r = build_record(U, "PPL2601", [ev("PPL 1.1", "2026-12-01"), ev("PPL 1.2")], NOW)
    assert [(i["title"], i["status"]) for i in r["items"]] == [("PPL 1.1", "complete"), ("PPL 1.2", "missing")]

def test_exam_scores_sorted_newest_first_limit_10():
    evs = [ev(f"Exam {d}", f"2026-12-{d:02d}", 80.0, "exam") for d in range(1, 13)]
    r = build_record(U, "PPL2601", evs, NOW)
    assert len(r["exams"]) == 10 and r["exams"][0]["date"] == "2026-12-12"

def test_email_lowercased_and_trimmed():
    assert build_record(U, "PPL2601", [], NOW)["email"] == "jane.doe@aeroguard.com"

def test_no_evaluations_gives_empty_lists():
    r = build_record(U, "PPL2601", [], NOW)
    assert r["items"] == [] and r["exams"] == [] and r["updated"].startswith("2026-12-18")
