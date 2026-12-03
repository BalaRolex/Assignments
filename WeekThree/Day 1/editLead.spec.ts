import { expect, test } from "@playwright/test";
test("Edit Lead In Testtaps", async ({ page }) => {
  async function updateLead(
    firstName: string,
    lastName: string,
    companyName: string,
    updatedCompanyName: string,
  ) {
    await page.goto("https://leaftaps.com/opentaps/control/main");
    await page.getByRole("textbox", { name: "Username" }).fill("democsr2");
    await page.getByLabel("Password").fill("crmsfa");
    await page.getByRole("button", { name: "Login" }).click();
    await page.locator('//div[@id="button"]/a').click();
    await page.getByRole("link", { name: "Leads" }).click();
    await page.getByRole("link", { name: "Create Lead" }).click();
    await page
      .locator('//*[@id="createLeadForm_companyName"]')
      .fill(companyName);
    await page.locator('//*[@id="createLeadForm_firstName"]').fill(firstName);
    await page.locator('//*[@id="createLeadForm_lastName"]').fill(lastName);
    await page.locator('input[name="submitButton"]').click();
    await page.getByRole("link", { name: "Edit", exact: true }).click();
    await page
      .locator('//*[@id="updateLeadForm_companyName"]')
      .fill(updatedCompanyName);
    await page.getByRole("button", { name: "Update" }).click();
    let updatedName = await page
      .locator("#viewLead_companyName_sp")
      .innerText();
    expect(updatedName).toContain(updatedCompanyName);
  }
  await updateLead("Test01", "User01", "TCSS", "TataConsult");
});
