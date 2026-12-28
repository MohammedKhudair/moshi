"""Exercise the actual shelf hit targets. Run with Python Playwright and Chromium."""
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


DIST = Path(__file__).resolve().parents[1] / "dist"


def local(route):
    path = urlsplit(route.request.url).path.strip("/") or "index.html"
    asset = (DIST / path).resolve()
    if DIST in asset.parents and asset.is_file():
        route.fulfill(path=asset)
    else:
        route.abort()


def check(browser, width, height, touch):
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=touch)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("https://moshi.test/**", local)
    page.goto("https://moshi.test/#lesson/1/1", wait_until="domcontentloaded")
    page.locator("#tutorSkip").click()
    page.evaluate("""dark => {
        document.documentElement.classList.toggle('dark',dark);
        localStorage.setItem('moshi.shelf.tour.1','1');
        return moshiTales.open('bridge');
    }""", touch)
    page.locator(".review").click()
    shelf = page.locator(".areas")
    tabs = shelf.locator("button")
    words = tabs.nth(1)

    def settled(index):
        expect(tabs.nth(index)).to_have_attribute("aria-pressed", "true")
        expect(page.locator(".inTransit,.desk[inert],.shelfGold")).to_have_count(0)
        expect(page.locator(["#toBook", ".wSay", ".soundPage", ".pqBoard"][index])).to_be_visible()

    settled(0)
    # A held mouse press used to move the real button out from under the cursor.
    for fraction in (0.01, 0.99, 0.35):
        box = words.bounding_box()
        x, y = box["x"] + box["width"] * fraction, box["y"] + box["height"] / 2
        if touch:
            page.touchscreen.tap(x, y)
        else:
            page.mouse.move(x, y)
            page.mouse.down()
            page.wait_for_timeout(250)
            assert words.bounding_box() == box, "The hit target moved during the press"
            page.mouse.up()
        settled(1)
        tabs.first.click()
        settled(0)

    icon = words.locator(".shelfIcon")
    icon.tap() if touch else icon.click()
    settled(1)
    tabs.nth(2).click()
    settled(2)
    # Cancel the outgoing fade before 'finish', as when an animation is interrupted.
    words.evaluate("""button => {
        button.click();
        button.getRootNode().querySelector('.desk').getAnimations().forEach(a=>a.cancel());
    }""")
    settled(1)
    shelf.evaluate("nav => [0, 3, 2, 1].forEach(i => nav.children[i].click())")
    settled(1)
    page.emulate_media(reduced_motion="reduce")
    tabs.first.click()
    settled(0)
    words.press("Enter")
    settled(1)
    assert not errors, errors
    page.close()
    print(f"PASS {width}x{height} shelf presses, interrupted fade and rapid switches", flush=True)


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=which("chromium"))
        for size in [(1280, 720, False), (794, 685, False), (390, 844, True), (844, 390, True)]:
            check(browser, *size)
        browser.close()
