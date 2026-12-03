import { expect, test } from "@playwright/test";
test("Create Lead In Testtaps", async ({ page }) => {
  async function updateLead(
    firstName: string,
    lastName: string,
    companyName: string,
    salutation: string,
    title: string,
    annualRevenue: string,
    departmnent: string,
    number: string,
  ) {
    await page.goto("https://leaftaps.com/opentaps/control/main");
    await page.getByRole("textbox", { name: "Username" }).fill("democsr2");
    await page.getByLabel("Password").fill("crmsfa");
    await page.getByRole("button", { name: "Login" }).click();
    await page.getByRole("link", { name: "CRM/SFA" }).click();
    await page.getByRole("link", { name: "Leads" }).click();
    await page.getByRole("link", { name: "Create Lead" }).click();
    await page.locator("#createLeadForm_companyName").fill(companyName);
    await page.locator("#createLeadForm_firstName").fill(firstName);
    await page.locator("#createLeadForm_lastName").fill(lastName);
    await page.locator("#createLeadForm_personalTitle").fill(salutation);
    await page.locator("#createLeadForm_generalProfTitle").fill(title);
    await page.locator("#createLeadForm_annualRevenue").fill(annualRevenue);
    await page.locator("#createLeadForm_departmentName").fill(departmnent);
    await page.locator("#createLeadForm_primaryPhoneNumber").fill(number);
    await page.getByRole("button", { name: "Create Lead" }).nth(1).click();
  }
  await updateLead(
    "Test02",
    "User02",
    "Natwest",
    "Mr.",
    "Tester",
    "20L",
    "CSE",
    "1234567890",
  );
});
