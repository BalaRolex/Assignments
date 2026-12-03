import { expect, test } from "@playwright/test";
test.use({
  storageState: "Data/sflogin.json",
});
test("Edit Individual", async ({ page }) => {
  async function editIndividual(
    lastName: string,
    firstName: string,
    salutation: string,
  ) {
    await page.goto(
      "https://orgfarm-fc4ea915f7-dev-ed.develop.lightning.force.com/lightning/page/home",
    );
    await page.getByRole("button", { name: "App Launcher" }).click();
    await page.getByLabel("View All Applications").click();
    await page.getByPlaceholder("Search apps or items...").fill("individuals");
    await page.getByRole("link", { name: "Individuals" }).click();
    const listSearch = page.getByPlaceholder("Search this list...");
    await listSearch.fill(lastName);
    await listSearch.press("Enter");

    const individualRow = page.getByRole("row").filter({ hasText: lastName });
    await expect(individualRow).toBeVisible();
    await individualRow.getByRole("button", { name: "Show Actions" }).click();
    await page.getByRole("menuitem", { name: "Edit" }).click();
    await page.getByRole("textbox", { name: "First Name" }).fill(firstName);
    await page.getByRole("combobox", { name: "Salutation --None--" }).click();
    await page.getByText(salutation).click();
    await page.getByRole("button", { name: "Save", exact: true }).click();
    let editedIndividualName = await page
      .getByRole("link", { name: firstName + " " + lastName })
      .innerText();
    await expect(editedIndividualName).toContain(firstName);
  }
  await editIndividual("Manimuthu", "Test", "Mr.");
});
