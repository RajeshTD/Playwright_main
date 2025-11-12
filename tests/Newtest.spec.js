import { test, expect } from '@playwright/test';
import { allure } from "allure-playwright";
import commonmethods from "../Common/Keywords"

test('test', async ({ page }) => 
{

    const keyword = new commonmethods(page);

  allure.label("Owner", "Muthuram");
  allure.epic("Automation of Convr Application");
  allure.feature("Answers Stage 1");
  allure.story("Enter the mandatory fields and submit the form");

  await page.goto('https://staging.convr.io/');
  await keyword.type("#realmInput","admin@convr.com");
  await keyword.click("#realmButton");
  await keyword.type("#username","prabhakaran.sundaram-gdt+msig@convr.com");
  await keyword.type("#password",'Cubes123$');
  await keyword.click("#kc-login");
  await page.getByRole('button', { name: 'Assigned to me' }).click();
  await page.getByRole('menuitem', { name: 'Created by me' }).click();

}
);