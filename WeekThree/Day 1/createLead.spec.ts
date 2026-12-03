import { expect, test } from "@playwright/test";
test.use({
  storageState: "Data/sflogin.json",
});
test("create Lead", async ({ page }) => {
  async function createNewLead(
    salutation: string,
    name: string,
    company: string,
  ) {
    await page.goto(
      "https://orgfarm-fc4ea915f7-dev-ed.develop.lightning.force.com/lightning/page/home",
    );
    await page.getByRole("button", { name: "App Launcher" }).click();
    await page.getByLabel("View All Applications").click();
    await page.getByPlaceholder("Search apps or items...").fill("Leads");
    await page.waitForTimeout(50000);
    await page.getByRole("link", { name: "Leads" }).click();
    await page.waitForTimeout(50000);
    await page.getByText("Total Leads").nth(0).isVisible();
    await page.getByRole("button", { name: "New" }).click();
    await page.waitForTimeout(50000);
    await page.getByRole("combobox", { name: "Salutation" }).click();
    await page.getByText(salutation).click();
    await page.getByPlaceholder("Last Name").fill(name);
    await page.getByRole("textbox", { name: "Company" }).fill(company);
    await page.getByRole("button", { name: "Save", exact: true }).click();
    let createdLead = await page
      .locator('//*[@name="primaryField"]')
      .innerText();
    expect(createdLead).toContain(name);
  }
  await createNewLead("Mr.", "Manimuthu", "CTS");
});
