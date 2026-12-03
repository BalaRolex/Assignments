import { test } from "@playwright/test";

test("Different alerts", async ({ page }) => {
  page.goto("https://www.leafground.com/alert.xhtml");
  page.on("dialog", async (dialog) => {
    console.log(dialog.message());
    console.log(dialog.type());
    await page.waitForTimeout(2000);
    await dialog.accept("Playwright");
  });
  await page
    .locator(
      '[class="ui-button ui-widget ui-state-default ui-corner-all ui-button-text-icon-left ui-button-success"]',
    )
    .click();
});
