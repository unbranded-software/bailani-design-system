"""Interaction regressions for the live component showcase.

Run with: python3 src/showcase/selection-controls.test.py
"""
import unittest
from playwright.async_api import async_playwright


class SelectionControlsTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.playwright = await async_playwright().start()
        self.addAsyncCleanup(self.playwright.stop)
        self.browser = await self.playwright.chromium.launch(headless=True)
        self.addAsyncCleanup(self.browser.close)
        self.page = await self.browser.new_page()
        await self.page.goto("http://localhost:8080/components", wait_until="domcontentloaded")
        await self.page.get_by_role("checkbox", name="Include pending results", exact=True).wait_for(state="attached")
        await self.page.wait_for_function("() => { const el = document.querySelector('#switch button[role=switch]'); return el && Object.keys(el).some(key => key.startsWith('__reactProps')); }")

    async def test_switch_moves_right_when_on_and_returns_left_when_off(self):
        toggle = self.page.get_by_role("switch", name="Auto-print reports", exact=True)
        await toggle.scroll_into_view_if_needed()
        async def position():
            await toggle.evaluate("el => Promise.all(el.getAnimations({subtree: true}).map(a => a.finished))")
            return await toggle.evaluate("el => { const track = el.getBoundingClientRect(); const thumb = el.firstElementChild.getBoundingClientRect(); return {left: thumb.left - track.left, right: track.right - thumb.right}; }")
        off = await position()
        for _ in range(3):
            await toggle.click()
            self.assertEqual(await toggle.get_attribute("aria-checked"), "true")
            on = await position()
            self.assertGreater(on["left"], off["left"])
            self.assertGreaterEqual(on["right"], 0)
            await toggle.press("Space")
            self.assertEqual(await toggle.get_attribute("aria-checked"), "false")
            returned = await position()
            self.assertAlmostEqual(returned["left"], off["left"], delta=0.1)

    async def test_checkbox_toggles_by_label_and_keyboard(self):
        checkbox = self.page.get_by_role("checkbox", name="Include pending results", exact=True)
        await self.page.get_by_text("Include pending results", exact=True).click()
        self.assertTrue(await checkbox.is_checked())
        await checkbox.press("Space")
        self.assertFalse(await checkbox.is_checked())

    async def test_disabled_checkbox_cannot_change(self):
        checkbox = self.page.get_by_role("checkbox", name="External assessment complete", exact=True)
        self.assertTrue(await checkbox.is_disabled())
        await checkbox.evaluate("el => el.click()")
        self.assertFalse(await checkbox.is_checked())

    async def test_disabled_switch_cannot_change(self):
        toggle = self.page.get_by_role("switch", name="External sync Managed by your administrator", exact=True)
        self.assertTrue(await toggle.is_disabled())
        await toggle.evaluate("el => el.click()")
        self.assertEqual(await toggle.get_attribute("aria-checked"), "false")


if __name__ == "__main__":
    unittest.main()