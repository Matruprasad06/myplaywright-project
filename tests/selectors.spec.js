import{test,expect} from '@playwright/test'
test('Selectors Demo', async({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

});