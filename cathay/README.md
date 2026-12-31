# Cathay Pacific Training Tracker

Sign-in site. The page holds no tracker data: after a Microsoft sign-in the data service
(a Power Automate flow, address in `config.js`) returns the data for that person's role.

- **management**: the full tracker (`app.js`)
- **instructor**: only their own IP Briefs & Goals (`inst.js`)

`tools/split_data.py` turns the tracker data into the files the service serves.
Preview locally with `?preview=full` or `?preview=ip` (needs `_preview/*.json`, git-ignored).
