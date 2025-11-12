import { test, expect } from "@playwright/test";
import commonmethods from "../Common/Keywords";
import Login_Locators from "../Common/Locators";
import { allure } from "allure-playwright";
import readNextColumn from "../Common/Utils";

test("Draft Invoice", async ({ page }) => {
  const keyword = new commonmethods(page);
  const Loc = new Login_Locators(page);

  const Filepath = "./Test Files/Testdata.xlsx";

  const Username = await readNextColumn(Filepath, "Sheet1", "Username");
  const Passw_ord = await readNextColumn(Filepath, "Sheet1", "Password");
  const Modulename = await readNextColumn(Filepath, "Sheet1", "ModuleName");

  allure.label("Owner", "Muthuram");
  allure.epic("Automation of Convr Application");
  allure.feature("Answers Stage 1");
  allure.story("Enter the mandatory fields and submit the form");

  await keyword.navigate("https://staging.convr.io/");

  await expect(page.getByRole("img", { name: "convr" })).toBeVisible();
  
  await page.getByRole("textbox", { name: "Email" }).click();
  await page.getByRole("textbox", { name: "Email" }).type("admin@convr.com");
  await page.getByRole("button", { name: "Next" }).click();
  await page
    .getByRole("textbox", { name: "Username or email" })
    .fill("prabhakaran.sundaram-gdt+msig@convr.com");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("Cubes123$");
  await page.getByRole("button", { name: "Sign In" }).click();

  await expect(
    page.getByRole("row", { name: "Column with Header Selection" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Assigned to me" }).click();
  await expect(
    page.getByRole("menu", { name: "Assigned to me" })
  ).toBeVisible();

  await page.getByRole("menuitem", { name: "Created by me" }).click();

  //   await expect(page).toHaveTitle("SVM LRPV2 ");

  //   await keyword.waitForVisible(Loc.UsernameInput);

  //   await keyword.Filkeys(Loc.UsernameInput, Username);

  //   await keyword.Filkeys(Loc.PasswordInput, Passw_ord);

  //   await keyword.click(Loc.LoginButton);

  //   if (await page.locator(Loc.Processing).isVisible()) {
  //     await page.locator(Loc.Processing).isHidden();
  //   }

  //   await keyword.click(Loc.ModuleInput);

  //   await keyword.type(Loc.ModuleInput, Modulename);

  //   await keyword.click(Loc.SelectII);
});
