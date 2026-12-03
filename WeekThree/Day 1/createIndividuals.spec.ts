import { expect, test } from "@playwright/test";
test.use({
  storageState: "Data/sflogin.json",
});
test("create Individuals", async ({ page }) => {
  async function createNewIndividual(lastName: string) {
    await page.goto(
      "https://orgfarm-fc4ea915f7-dev-ed.develop.lightning.force.com/lightning/page/home",
    );
    await page.getByRole("button", { name: "App Launcher" }).click();
    await page.getByLabel("View All Applications").click();
    await page.getByPlaceholder("Search apps or items...").fill("individuals");
    await page.getByRole("link", { name: "Individuals" }).click();
    await page.getByRole("heading", { name: "Individuals" }).isVisible();
    await page.getByRole("button", { name: "New" }).click();
    await page.getByRole("textbox", { name: "Last Name" }).fill(lastName);
    await page.getByRole("button", { name: "Save", exact: true }).click();
    let createdIndividual = await page
      .locator('(//span[@class="uiOutputText"])[1]')
      .innerText();
    await expect(createdIndividual).toBe(lastName);
  }
  await createNewIndividual("Manimuthu");
});
