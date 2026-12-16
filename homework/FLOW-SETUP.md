# AeroGuard Homework flow: setup

One SharePoint list plus one Power Automate flow. The page calls the flow with a Microsoft token; the flow checks who the caller is, then reads or writes the list.

## 1. SharePoint list: "Homework Submissions"
Create it on the Academic Class Lists site (or any ground-training site). Columns (all single line of text unless noted):

| Column | Type | Notes |
|---|---|---|
| Title | Single line | Key: `email|worksheetId`, e.g. `jane@x.com|ppl-1.1`. Unique, enforce unique values. |
| StudentName | Single line | |
| StudentEmail | Single line | lowercase |
| Cert | Choice | ppl, ir |
| Worksheet | Single line | e.g. `ppl-1.1` |
| Status | Choice | Submitted, Graded, Needs revision |
| Score | Number | 0-100, blank until graded |
| SubmittedAt | Date and time | |
| Answers | Multiple lines (plain text) | JSON `{"1":"...","2":"..."}` |
| Grade | Multiple lines (plain text) | JSON `{"marks":{"1":"c"},"comments":{"1":"..."},"overall":"..."}` |
| GradedBy | Single line | |
| GradedAt | Date and time | |

## 2. Flow: "AeroGuard Homework API"
Trigger: **When an HTTP request is received** (anyone can call; the flow does its own check). Method POST. Body JSON schema:
`{"type":"object","properties":{"token":{"type":"string"},"action":{"type":"string"},"ws":{"type":"string"},"cert":{"type":"string"},"answers":{"type":"object"},"id":{"type":"string"},"marks":{"type":"object"},"comments":{"type":"object"},"overall":{"type":"string"},"status":{"type":"string"},"score":{}}}`

The page sends `Content-Type: text/plain` with a JSON body, so first add **Parse JSON** on `json(triggerBody())` ... if the trigger already parsed it, skip this. If the body arrives as a string, use `json(string(triggerBody()))`.

1. **HTTP** GET `https://graph.microsoft.com/v1.0/me`, header `Authorization: Bearer @{body('Parse_JSON')?['token']}`. (Same call the scores flow uses.) Scope: Run after: continue on failure.
2. **Condition**: step 1 status = 200. If not, Response 200 `{"ok":false,"error":"signin"}` and Terminate.
3. **Compose** `email` = `toLower(coalesce(body('Me')?['mail'], body('Me')?['userPrincipalName']))`; `name` = `body('Me')?['displayName']`.
4. **Compose** `isInstructor`: copy the instructor check from the existing scores flow (same instructor list).
5. **Switch** on `action`:
   - **mine**: Get items from the list, Filter Query `StudentEmail eq '@{outputs('email')}'`. Response 200 `{"ok":true,"items":@{body('Get_items')?['value']}}`.
   - **list**: if not instructor, Response `{"ok":false,"error":"Not an instructor"}`. Else Get items (Top Count 5000), Response `{"ok":true,"items":...}`.
   - **submit**: Key = `@{outputs('email')}|@{ws}`. Get items, Filter `Title eq '<key>'`. If found: if its Status is Graded, respond `{"ok":false,"error":"Already graded"}`; else Update item. If not found: Create item. Fields: Title key, StudentName, StudentEmail, Cert, Worksheet, Status `Submitted`, Score blank, SubmittedAt `utcNow()`, Answers `string(answers)`, Grade blank. Response `{"ok":true}`.
   - **grade**: instructor only. Update item whose Title = `id`: Status = `status`, Score = `score`, Grade = `string(json(concat('{"marks":',string(marks),',"comments":',string(comments),',"overall":',string(overall),'}')))`, GradedBy = `name`, GradedAt = `utcNow()`. Response `{"ok":true}`.
   - Default: Response `{"ok":false,"error":"Unknown action"}`.

## 3. Connect the page
Copy the trigger's HTTP POST URL into `HW_FLOW` near the top of the script in `homework/index.html`, commit and push. Preview mode (browser-only storage) turns off.

The page already reads the list's column names (Title, Worksheet, Cert, StudentName, StudentEmail, Status, Score, SubmittedAt, Answers, Grade, GradedBy, GradedAt).
