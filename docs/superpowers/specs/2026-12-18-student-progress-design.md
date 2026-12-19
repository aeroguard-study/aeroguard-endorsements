# Student "My Progress" page (FlightReady) - short design

## Intent
Students see where they stand in FlightReady (exams, lessons, missing items) without asking an instructor, and gaps get caught early.

## Goals
- A "My Progress" page under Students: signed-in student sees ONLY their own record.
- Content: completed vs missing items checklist, recent exam scores, link to the matching study tool.
- Data comes from FlightReady via the existing daily 6:00 AM sync on Hayden's PC (no API key on the site).

## Non-goals
- No live FlightReady calls from the browser. No instructor view (Power BI stays). No editing data.

## Anti-goals
- Any student seeing another student's data, or data readable without sign-in (e.g. a public JSON file on GitHub Pages).

## Constraints
- Site is static and public (GitHub Pages); FlightReady API is read-only and key-protected.
- Microsoft sign-in via the existing Entra app (same pattern as the endorsement generator); needs students to have AeroGuard Microsoft accounts (UNCONFIRMED - first thing to verify).
- Student records live in SharePoint (Graph read with the student's own token), restricted so a student can read only their row.

## Approaches
1. (Chosen) Daily sync writes one record per student keyed by AeroGuard email to SharePoint; page reads the signed-in student's row via Graph.
2. Public per-student JSON on the site: rejected, readable by anyone.
3. Power BI embed per student: rejected, needs licenses/row-level security students lack.

## Open items for builder
- Confirm students have AeroGuard M365 accounts and what SharePoint permissions model enforces row-level privacy.
- Hayden to confirm items shown (exams, lessons, stage checks).
- Needs IT: Entra consent/redirect URIs for the student scope.
