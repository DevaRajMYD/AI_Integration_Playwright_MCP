const { Given, Then, When } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const {
  AdactinLoginPage,
} = require('../pages/AdactinLoginPage');
const {
  AdactinSearchHotelPage,
} = require('../pages/AdactinSearchHotelPage');

Given('I open the Adactin Hotel login page', async function () {
  this.loginPage = new AdactinLoginPage(this.page);
  await this.loginPage.goto();
  this.searchHotelPage = new AdactinSearchHotelPage(this.page);
});

Then('the login form should be visible', async function () {
  await expect(this.loginPage.heading).toBeVisible();
});

When('I enter username {string}', async function (username) {
  await this.loginPage.enterUsername(username);
});

When('I enter password {string}', async function (password) {
  await this.loginPage.enterPassword(password);
});

When('I submit the login form', async function () {
  await this.loginPage.submitLogin();
});

Then(
  'the login result should be {string}',
  async function (result) {
    this.loginResult = result;

    if (result === 'successful') {
      await expect(this.page).toHaveURL(/\/SearchHotel\.php$/);
      await expect(this.searchHotelPage.welcomeMessage).toBeVisible();
      return;
    }

    if (result === 'rejected') {
      await expect(this.page).not.toHaveURL(/\/SearchHotel\.php$/);
      return;
    }

    throw new Error(`Unsupported login result: "${result}"`);
  },
);

Then(
  'the following hotel search fields should be visible:',
  async function (fields) {
    for (const [label] of fields.raw()) {
      await expect(this.page.getByText(label, { exact: true })).toBeVisible();
    }
  },
);

When('I select {string} from the location dropdown', async function (location) {
  await this.searchHotelPage.selectLocation(location);
});

When('I select {string} from the hotel dropdown', async function (hotel) {
  await this.searchHotelPage.selectHotel(hotel);
});

When('I select {string} from the room type dropdown', async function (roomType) {
  await this.searchHotelPage.selectRoomType(roomType);
});

When('I select {string} from the number of rooms dropdown', async function (roomCount) {
  await this.searchHotelPage.selectRoomCount(roomCount);
});

When('I set the check-in date to {string}', async function (relativeDate) {
  await this.searchHotelPage.setCheckInDate(relativeDate);
});

When('I set the check-out date to {string}', async function (relativeDate) {
  await this.searchHotelPage.setCheckOutDate(relativeDate);
});

When('I select {string} from the adults per room dropdown', async function (adults) {
  await this.searchHotelPage.selectAdults(adults);
});

When('I select {string} from the children per room dropdown', async function (children) {
  await this.searchHotelPage.selectChildren(children);
});

When('I submit the hotel search', async function () {
  await this.searchHotelPage.searchButton.click();
});

Then('the selected location should be {string}', async function (location) {
  await expect(this.searchHotelPage.locationDropdown).toHaveValue(location);
});

Then('I should land on the hotel selection page', async function () {
  await expect(this.page).toHaveURL(/\/SelectHotel\.php$/);
  await expect(this.searchHotelPage.searchResultsHeading).toBeVisible();
});

Then('I should see the message {string}', async function (message) {
  if (this.loginResult === 'successful') {
    await expect(this.searchHotelPage.usernameWelcomeMessage).toHaveValue(message);
    return;
  }

  await expect(this.page.getByText(message, { exact: false })).toBeVisible();
});
