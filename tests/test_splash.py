"""Run with Python, Playwright and Google Chrome installed."""
import unittest
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
HOME = "https://knuth.test/"


def serve(route):
    for asset in ("", "css/splash.css", "js/splash.js", "img/logo-white.svg"):
        if route.request.url.split("?")[0] == HOME + asset:
            return route.fulfill(path=ROOT / (asset or "index.html"))
    route.abort()


class SplashTest(unittest.TestCase):
    def test_reload(self):
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(channel="chrome")
            try:
                for width, height in [(1440, 900), (390, 844), (320, 568), (844, 390)]:
                    with self.subTest(width=width):
                        page = browser.new_page(viewport=dict(width=width, height=height))
                        page.route("**/*", serve)
                        page.goto(HOME, wait_until="domcontentloaded")
                        intro = page.locator("#kth-intro")
                        self.assertTrue(intro.is_visible())
                        page.keyboard.press("Escape")
                        self.assertFalse(intro.is_visible())
                        page.reload(wait_until="domcontentloaded")
                        self.assertTrue(intro.is_visible(), "Splash missing on reload")
                        label = intro.locator("span")
                        self.assertEqual(label.text_content(), "Bitcoin Cash. At Full Speed.")
                        box = label.bounding_box()
                        self.assertGreaterEqual(box["x"], 0)
                        self.assertLessEqual(box["x"] + box["width"], width)
                        self.assertTrue(label.evaluate(
                            "el => el.offsetHeight <= Math.ceil(parseFloat(getComputedStyle(el).lineHeight))"
                        ))
                        page.emulate_media(reduced_motion="reduce")
                        page.reload(wait_until="domcontentloaded")
                        self.assertFalse(intro.is_visible())
                        page.close()
            finally:
                browser.close()


if __name__ == "__main__":
    unittest.main()
