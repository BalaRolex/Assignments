import { expect, test } from "@playwright/test";
test("Input & Assertions", async ({ page }) => {
  await page.goto("https://leafground.com/input.xhtml");
  let disabledTextbox = await page.getByPlaceholder("Disabled");
  expect(disabledTextbox).toBeDisabled();
  let enabledTextbox = page.getByPlaceholder("Babu Manickam");
  await expect(enabledTextbox).toBeEditable();
  enabledTextbox.fill("Bala");
  await expect.soft(enabledTextbox).toBeDisabled();
  let clearTypedText = await page.locator(
    '//input[contains (@value,"Can you clear me, please?")]',
  );
  console.log("Before Clear:", await clearTypedText.getAttribute("value"));
  clearTypedText.clear();
  await page.waitForTimeout(10000);
  clearTypedText.fill("Playwright Learning");
});
