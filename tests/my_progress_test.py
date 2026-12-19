import json, subprocess, time, sys
from playwright.sync_api import sync_playwright

URL = "http://localhost:8767/hub/my-progress/"
REC = {"email": "jane.doe@aeroguard.com", "name": "Jane Doe", "class": "PPL2601",
       "updated": "2099-01-01T00:00:00+00:00",
       "items": [{"title": "PPL 1.1", "status": "complete", "date": "2026-12-01"},
                 {"title": "PPL 1.2", "status": "missing", "date": None}],
       "exams": [{"title": "PPL 1.1 Test Prep", "score": 92.0, "date": "2026-12-01"}]}

def stub(user, signed):
    return """
    window.msal={PublicClientApplication:function(){
      var acct={username:%s};var s=%s;
      this.initialize=async function(){};
      this.getAllAccounts=function(){return s?[acct]:[]};
      this.loginPopup=async function(){s=true;return{account:acct}};
      this.acquireTokenSilent=async function(){return{accessToken:'t'}};
    }};""" % (json.dumps(user), "true" if signed else "false")

def run(pg_setup, user=" Jane.Doe@AeroGuard.com ", signed=True, graph=None, w=1100):
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": w, "height": 800})
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.add_init_script(stub(user, signed))
        reqs = []
        def h(route):
            reqs.append(route.request.url)
            if graph is None: return route.fulfill(status=404, body="")
            route.fulfill(status=200, content_type="application/json", body=json.dumps(graph))
        pg.route("https://graph.microsoft.com/**", h)
        pg.route("https://cdn.jsdelivr.net/**", lambda r: r.abort())
        pg.route("https://fonts.g*/**", lambda r: r.abort()); pg.goto(URL, wait_until="domcontentloaded"); pg_setup(pg); pg.wait_for_timeout(600)
        txt = pg.inner_text("#mp-out"); ov = pg.evaluate("document.documentElement.scrollWidth-innerWidth")
        b.close(); return txt, errs, reqs, ov

def test_signed_out_shows_only_signin():
    t, e, r, _ = run(lambda pg: None, signed=False)
    assert "Sign in with Microsoft" in t and "Jane" not in t and r == [] and e == []

def test_renders_complete_and_missing():
    t, e, r, _ = run(lambda pg: None, graph=REC)
    assert "1 of 2 items complete (50%)" in t and "PPL 1.2" in t and "92%" in t and "faa.psiexams" not in t and e == []

def test_no_record_message():
    t, *_ = run(lambda pg: None, graph=None)
    assert "No progress record found" in t and "Jane" not in t

def test_case_insensitive_email_and_only_own_path():
    t, e, r, _ = run(lambda pg: None, graph=REC)
    assert len(r) == 1 and r[0].endswith("jane.doe%40aeroguard.com.json:/content")

def test_mismatched_record_not_shown():
    t, *_ = run(lambda pg: None, graph={**REC, "email": "other@aeroguard.com"})
    assert "Jane" not in t and "No progress record" in t

def test_zero_exams_no_nan():
    t, *_ = run(lambda pg: None, graph={**REC, "exams": [], "items": []})
    assert "NaN" not in t and "No exam attempts yet" in t and "0 of 0 items complete (0%)" in t

def test_stale_warning():
    t, *_ = run(lambda pg: None, graph={**REC, "updated": "2020-01-01T00:00:00+00:00"})
    assert "more than 3 days old" in t

def test_no_horizontal_overflow_400px():
    *_, ov = run(lambda pg: None, graph=REC, w=400)
    assert ov <= 0

def test_click_signin_flow_shows_record():
    t, e, r, _ = run(lambda pg: pg.click("#mp-btn"), signed=False, graph=REC)
    assert "Jane Doe" in t and e == []
