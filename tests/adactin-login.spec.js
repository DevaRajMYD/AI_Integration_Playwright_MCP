// @ts-check
const { test, expect } = require('@playwright/test');
const { AdactinLoginPage } = require('./pages/AdactinLoginPage');
const { AdactinSearchHotelPage } = require('./pages/AdactinSearchHotelPage');

// testInfo provides a test-specific output path for the screenshots below.
test('logs in to Adactin Hotel App', async ({ page }, testInfo) => {
  // Create the page object that provides the login-page actions and locators.
  const loginPage = new AdactinLoginPage(page);

  // Open the application and confirm the login form is ready.
  await loginPage.goto();
  await expect(loginPage.heading).toBeVisible();

  // Capture the initial login page before entering credentials.
  await page.screenshot({
    path: testInfo.outputPath('01-login-page.png'),
    fullPage: true,
  });

  // Enter the account username and capture the populated form.
  await loginPage.enterUsername('Deva1988');
  await page.screenshot({
    path: testInfo.outputPath('02-username-entered.png'),
    fullPage: true,
  });

  // Enter the account password; the browser masks it in the screenshot.
  await loginPage.enterPassword('Deva@88');
  await page.screenshot({
    path: testInfo.outputPath('03-password-entered.png'),
    fullPage: true,
  });

  // Submit the login form to authenticate.
  await loginPage.submitLogin();

  // Verify authentication reached the hotel search page and capture it.
  const searchHotelPage = new AdactinSearchHotelPage(page);
  await expect(page).toHaveURL(/\/SearchHotel\.php$/);
  await expect(searchHotelPage.welcomeMessage).toBeVisible();
  await page.screenshot({
    path: testInfo.outputPath('04-login-success.png'),
    fullPage: true,
  });
});
