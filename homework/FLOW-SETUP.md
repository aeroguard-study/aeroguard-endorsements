# AeroGuard Homework: how it is wired

- **List:** "Homework Submissions" on the AeroGuard Ground Training SharePoint site (`/sites/AeroGuardDVTGroundTraining`). Columns: Title (key `email|worksheetId`), StudentName, StudentEmail, Cert, Worksheet, Status, Score, SubmittedAt, Answers (JSON), Grade (JSON), GradedBy, GradedAt.
- **Flow:** "AeroGuard Homework API" in Power Automate (HTTP trigger, "Anyone" like the score flows). Steps: parse body, call Graph `/me` with the caller's token, work out email and whether they are on the instructor list (same six addresses as "Practice test scores read"), look up list rows, decide if a write is allowed, write (create or MERGE), respond.
- **Actions** the page sends: `mine`, `list` (instructors only), `submit`, `grade` (instructors only; a graded worksheet cannot be resubmitted).
- **Page:** `HW_FLOW` near the top of the script in `homework/index.html` holds the flow URL. Empty = preview mode (browser-only).
- **Instructor list:** edit the `contains(createArray(...))` in the "Compose 2" step of the flow (and keep it in sync with the other flows).
