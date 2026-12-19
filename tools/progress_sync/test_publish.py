import json
from publish import publish_record

class Fake:
    def __init__(self): self.puts, self.invites = [], []
    def put_file(self, folder_id, name, data): self.puts.append((folder_id, name, data)); return "item1"
    def invite(self, item_id, email): self.invites.append((item_id, email))

REC = {"email": "jane.doe@aeroguard.com", "name": "Jane", "items": [], "exams": []}

def test_uploads_file_named_by_lowercase_email():
    g = Fake(); publish_record(g, "F1", REC)
    assert g.puts[0][0] == "F1" and g.puts[0][1] == "jane.doe@aeroguard.com.json"
    assert json.loads(g.puts[0][2])["name"] == "Jane"

def test_invites_only_that_student():
    g = Fake(); publish_record(g, "F1", REC)
    assert g.invites == [("item1", "jane.doe@aeroguard.com")]

def test_rejects_unsafe_email_names():
    g = Fake()
    for bad in ("../x@a.com", "a/b@a.com", "", "noatsign"):
        try: publish_record(g, "F1", {**REC, "email": bad}); assert False, bad
        except ValueError: pass
    assert g.puts == []
