"""Open a Streamlit Community Cloud app in a headless browser so it does not go to sleep.

If the app is asleep, press "Yes, get this app back up!" and wait for it to start.
Exit with an error if the app never loads, so the failed run shows in GitHub Actions
(and GitHub sends its failure email).
"""
import sys
from playwright.sync_api import sync_playwright

URL = sys.argv[1]


def visit(page):
    page.goto(URL, wait_until="domcontentloaded", timeout=120_000)
    wake = page.get_by_role("button", name="Yes, get this app back up!")
    app = page.frame_locator("iframe").first.locator('[data-testid="stApp"]')
    # The sleep page can take a while to render: wait for either the wake button or the app.
    for _ in range(60):
        if wake.count() or app.count():
            break
        page.wait_for_timeout(1_000)
    if wake.count():
        print(f"{URL}: asleep, waking it up")
        wake.first.click()
    else:
        print(f"{URL}: awake")
    app.wait_for(timeout=240_000)   # a cold start can take a few minutes
    print(f"{URL}: loaded")


with sync_playwright() as p:
    browser = p.chromium.launch()
    ok = False
    for attempt in (1, 2):
        page = browser.new_page()
        try:
            visit(page)
            ok = True
            break
        except Exception as exc:
            print(f"{URL}: attempt {attempt} failed: {exc}")
        finally:
            page.close()
    browser.close()
    sys.exit(0 if ok else 1)
