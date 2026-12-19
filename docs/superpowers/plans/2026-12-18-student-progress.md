# Student "My Progress" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A signed-in student sees only their own FlightReady progress on the AeroGuard ground site.

**Architecture:** Hayden's existing daily 6:00 AM PC sync pulls FlightReady data and writes one JSON record per student into a private SharePoint folder, granting read to that student only. The static page signs in with the existing Entra app (MSAL) and reads only the file for the signed-in email through Graph with the student's own token. No FlightReady key ever reaches the site.

**Tech Stack:** Static HTML/JS (GitHub Pages), msal-browser 2.38.3, Microsoft Graph v1.0, Python 3 sync script, Playwright for page tests.

**Spec:** docs/superpowers/specs/2026-12-18-student-progress-design.md

## Global Constraints

- Entra app: client id `172b7e73-62e2-42e1-bdb7-8fd2c7494556`, tenant `08e61745-5193-422e-b98f-80de1f581f6c` (same as index.html `MS`); new delegated scope only `Files.Read` (or `Files.Read.All` if IT requires), plus `User.Read`.
- Terminology: "pathway students" (not "civilian"); never copy third-party images.
- No FlightReady API key, student data or tokens in the repo or any public file.
- Page chrome follows hub/bugs/index.html; add `data-nobm`-free standard footer/site.js.
- Push site changes to GitHub without asking (standing rule); the sync script runs only on Hayden's PC.

## Review Focus

- Signed-in user not in roster / no file: shows "No progress record found" and nothing else.
- Signed-out or cancelled sign-in: shows only a sign-in button, no data.
- Student with zero exams or all items complete: renders without blanks or NaN.
- Email case/whitespace differences (`Jane.Doe@…`): record lookup is case-insensitive.
- Stale record: page shows "Updated <date>" and warns if older than 3 days.

---

### Task 1: Verify prerequisites (gate, no code)

**Files:**
- Create: `docs/superpowers/specs/2026-12-18-student-progress-prereqs.md`

- [ ] **Step 1:** Confirm with Hayden that pathway and USAF students have AeroGuard Microsoft accounts and which email FlightReady holds per student; record answer in the file.
- [ ] **Step 2:** Confirm with IT (Hayden to ask) that the Entra app may request `Files.Read` for students and that the SharePoint folder `Student Progress` can be created with inheritance broken and student-level read grants; record the answer.
- [ ] **Step 3:** If students lack accounts, stop and bring the alternative to Hayden. Commit the file.

### Task 2: Record builder (pure function)

**Files:**
- Create: `tools/progress_sync/build_record.py`
- Test: `tools/progress_sync/test_build_record.py`

**Interfaces:**
- Produces: `build_record(user: dict, class_name: str, evaluations: list[dict], now: datetime) -> dict` returning `{"email": str(lowercase), "name": str, "class": str, "updated": ISO8601, "items": [{"title", "status": "complete"|"missing", "date": str|None}], "exams": [{"title", "score": float|None, "date": str}]}`.

- [ ] **Step 1: Write failing tests** `test_complete_and_missing_items`, `test_exam_scores_sorted_newest_first_limit_10`, `test_email_lowercased_and_trimmed`, `test_no_evaluations_gives_empty_lists` using a fixture shaped like FlightReady's `/v1/users/{id}/courses/{courseId}` response (Hayden's existing `fnGetCourseExams` Power Query shows the field names; copy them).
- [ ] **Step 2:** Run `python3 -m pytest tools/progress_sync -v`; expect FAIL (module missing).
- [ ] **Step 3:** Implement `build_record`; an evaluation counts complete when it has a completion date.
- [ ] **Step 4:** Run tests; expect PASS. Commit.

### Task 3: Publish step in the sync

**Files:**
- Create: `tools/progress_sync/publish.py`
- Test: `tools/progress_sync/test_publish.py`

**Interfaces:**
- Consumes: `build_record` (Task 2).
- Produces: `publish_record(graph: GraphClient, folder_id: str, record: dict) -> None` uploading `<email>.json` to the folder and calling driveItem `invite` with `roles:["read"]`, `requireSignIn:true`, `sendInvitation:false` for that email only; `GraphClient` is a thin protocol (`put_file`, `invite`) so tests use a fake.

- [ ] **Step 1: Tests** `test_uploads_file_named_by_lowercase_email`, `test_invites_only_that_student_read_only_no_email_sent`, `test_never_writes_outside_folder`.
- [ ] **Step 2:** Run; expect FAIL. **Step 3:** Implement with `requests` and Hayden's existing Graph app token flow (client credentials). **Step 4:** Run; expect PASS.
- [ ] **Step 5:** Add the call to the existing 6 AM script by name once Hayden points to it (ask him; do not guess its path). Commit.

### Task 4: My Progress page

**Files:**
- Create: `hub/my-progress/index.html`, `hub/my-progress/render.js` (exports `renderRecord(rec, now) -> HTML string`)
- Test: `tests/my_progress_test.py` (Playwright, local server, fixtures; Graph mocked by route interception)

**Interfaces:**
- Produces: global `renderRecord`; page reads `…/drives/{DRIVE}/root:/Student Progress/{email}.json:/content` with the signed-in account's token (drive id copied from index.html's configuration).

- [ ] **Step 1: Tests** `signed_out_shows_only_signin`, `renders_complete_and_missing`, `no_record_message`, `case_insensitive_email`, `zero_exams_no_nan`, `stale_warning_over_3_days`, `no_horizontal_overflow_400px`.
- [ ] **Step 2:** Run; expect FAIL. **Step 3:** Implement page: MSAL popup sign-in, fetch own file only, 404 → no-record message; never request other paths. Study links use existing `hub/tools/` and `teaching/flashcards/`.
- [ ] **Step 4:** Run; expect PASS. Commit.

### Task 5: Wire-up and release

**Files:**
- Modify: `hub/students/index.html`, `hub/tools/index.html`, `site.js` (search index)

- [ ] **Step 0 (done):** "Schedule FAA exam (PSI)" quick link to https://faa.psiexams.com/ added to hub, Students and Instructors quick links; also link it from the My Progress page next to the exams list.
- [ ] **Step 1:** Add "My Progress" card to the Students hub and a search entry; keep Study Tools counts correct.
- [ ] **Step 2:** Rerun Task 4 tests plus load tests of hub/students and hub/tools (no page errors).
- [ ] **Step 3:** Commit, `git push -q origin HEAD:main`, verify HEAD == origin/main. Tell Hayden the page needs Task 1 approvals and the first sync to show data.
