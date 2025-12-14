import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.locator('body').click();
  await page.goto('https://www.google.com/?zx=1765389537962&no_sw_cr=1');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('orangehrm');
  await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3Dorangehrm%26sca_esv%3Dd44b221d688bac1f%26source%3Dhp%26ei%3D8bc5abGZOvDhseMP0uuzuAU%26iflsig%3DAOw8s4IAAAAAaTnGAfHUbFIkLOPDenz2iTz6IzbE7qom%26ved%3D0ahUKEwjx1Z64z7ORAxXwcGwGHdL1DFcQ4dUDCBA%26uact%3D5%26oq%3Dorangehrm%26gs_lp%3DEgdnd3Mtd2l6IglvcmFuZ2Vocm0yERAuGIAEGLEDGNEDGIMBGMcBMgUQABiABDIFEAAYgAQyBRAAGIAEMgUQABiABDIFEAAYgAQyBRAAGIAEMgUQABiABDIFEAAYgAQyBRAAGIAESMleULgWWKtAcAF4AJABAJgB2wGgAbYNqgEFMC42LjO4AQPIAQD4AQGYAgqgAp8OqAIKwgIKEAAYAxjqAhiPAcICChAuGAMY6gIYjwHCAg4QABiABBixAxiDARiKBcICDhAuGIAEGLEDGMcBGK8BwgIIEAAYgAQYsQPCAgsQABiABBixAxiDAcICERAAGIAEGLEDGIMBGIoFGI0GwgIIEC4YgAQYsQPCAgQQABgDwgIOEC4YgAQYsQMY0QMYxwHCAhEQLhiABBjHARiYBRiZBRivAcICBxAAGIAEGAqYAwfxBTyuE68nGWoSkgcFMS41LjSgB8FZsgcFMC41LjS4B5cOwgcHMC4yLjIuNsgHUIAIAA%26sclient%3Dgws-wiz%26sei%3DArg5afalCsvKseMPp6-ugQM&q=EhAkCUDiEBgv5KHAVUmBAmWSGILw5skGIjAUpc5ifbMKUKa2A1VEYRuirSGtc9S-QeN-ds1Dhl6dNuSHJYWGTTSmC_BFTsnFSQkyAVJaAUM');
  await page.locator('iframe[name="a-rf14dgr3jvos"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
  await page.locator('iframe[name="c-rf14dgr3jvos"]').contentFrame().locator('[id="1"]').click();
  await page.locator('iframe[name="c-rf14dgr3jvos"]').contentFrame().locator('[id="0"]').click();
  await page.locator('iframe[name="c-rf14dgr3jvos"]').contentFrame().locator('[id="1"]').click();
  await page.locator('iframe[name="c-rf14dgr3jvos"]').contentFrame().locator('[id="2"]').click();
  await page.locator('iframe[name="c-rf14dgr3jvos"]').contentFrame().locator('[id="1"]').click();
  await page.locator('iframe[name="c-rf14dgr3jvos"]').contentFrame().locator('[id="7"]').click();
  await page.locator('iframe[name="c-rf14dgr3jvos"]').contentFrame().getByRole('button', { name: 'Verify' }).click();
  await page.getByRole('link', { name: 'OrangeHRM OrangeHRM https://' }).click();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Username' }).fill('A');
  await page.getByRole('textbox', { name: 'Username' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
});