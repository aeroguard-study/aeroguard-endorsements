import json
import re

_SAFE = re.compile(r"^[a-z0-9._%+-]+@[a-z0-9.-]+$")


def publish_record(graph, folder_id: str, record: dict) -> None:
    """Upload <email>.json into folder_id and grant read to that student only.

    `graph` provides put_file(folder_id, name, data: str) -> item_id and
    invite(item_id, email) (read role, sign-in required, no email sent).
    """
    email = record["email"]
    if not _SAFE.match(email):
        raise ValueError(f"unsafe email for file name: {email!r}")
    item_id = graph.put_file(folder_id, f"{email}.json", json.dumps(record))
    graph.invite(item_id, email)
