# AeroGuard Course Progress: how it is wired

- **List:** "Course Progress" on the AeroGuard Ground Training SharePoint site, created from the Homework Submissions list so it has the same columns. Each row is one student and one lesson: `Title` = `email|course-<lesson>`, `Worksheet` = `course-<lesson>` (for example `course-1.2`), `Answers` = JSON `{sections, score, passed, attempts}`, `SubmittedAt` = last save.
- **Flow:** "AeroGuard Course Progress API", a copy of "AeroGuard Homework API". Both "Send an HTTP request to SharePoint" actions must use `getbytitle('Course Progress')` in their Uri. Turn it on, copy the HTTP POST URL from the trigger, and paste it into `CRS_FLOW` in `course/index.html`.
- **Actions** the page sends: `mine`, `list` (instructors only) and `submit` (every save).
- **Preview mode:** while `CRS_FLOW` is empty the page stores progress in the browser only.
