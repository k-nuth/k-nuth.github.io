"""Run with Python, Playwright and Google Chrome installed."""
import unittest
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
HOME = "https://knuth.test/"


def serve(route):
    for asset in ("", "labs.html", "kth-token.html", "css/site.css", "css/style.css",
                  "js/logo-spark.js", "img/logo-white.svg"):
        if route.request.url.split("?")[0] == HOME + asset:
            return route.fulfill(path=ROOT / (asset or "index.html"))
    route.abort()


class LogoSparkTest(unittest.TestCase):
    def test_header(self):
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(channel="chrome")
            try:
                for path, selector in [("", ".nav-brand img"), ("", "#navbar-logo"),
                                       ("labs.html", ".navbar-logo"), ("kth-token.html", ".navbar-logo")]:
                    with self.subTest(path=path, selector=selector):
                        page = browser.new_page()
                        page.route("**/*", serve)
                        page.clock.install()
                        page.add_init_script("Math.random = () => 0")
                        page.goto(HOME + path)
                        if selector == "#navbar-logo":
                            page.evaluate("""() => {
                                document.querySelector('#initial-menu').classList.add('hidden-menu')
                                document.querySelector('#floating-navbar').classList.add('show')
                            }""")
                        elif path:
                            page.locator("nav").first.evaluate("nav => nav.classList.add('scrolled')")
                        page.clock.fast_forward(6000)
                        spark = page.locator(selector + " + .logo-spark")
                        self.assertTrue(spark.is_visible())
                        self.assertEqual(spark.evaluate("el => getComputedStyle(el).pointerEvents"), "none")
                        self.assertEqual(page.locator(".logo-spark").count(), 1)
                        self.assertEqual(spark.bounding_box(), page.locator(selector).bounding_box())
                        self.assertTrue(spark.evaluate("el => getComputedStyle(el).maskImage !== 'none'"))
                        self.assertTrue(spark.evaluate("el => el.getAnimations().length > 0"))
                        page.evaluate("Math.random = () => 0.9")
                        page.clock.fast_forward(750)
                        self.assertEqual(spark.count(), 0)
                        page.clock.fast_forward(13000)
                        self.assertEqual(spark.count(), 0)
                        page.clock.fast_forward(1100)
                        self.assertTrue(spark.is_visible())
                        page.emulate_media(reduced_motion="reduce")
                        spark.wait_for(state="detached", timeout=1500)
                        page.clock.fast_forward(20000)
                        self.assertEqual(page.locator(".logo-spark").count(), 0)
                        page.close()
            finally:
                browser.close()


if __name__ == "__main__":
    unittest.main()
