const { Given, When, Then } = require('@cucumber/cucumber');
const { By, until } = require('selenium-webdriver');
const { expect } = require('chai');

// --- Background & Login Steps ---

Given('I am on the SauceDemo login page', async function () {
  await this.driver.get('https://www.saucedemo.com/');
});

When('I login with valid credentials {string} and {string}', async function (username, password) {
  await this.driver.findElement(By.id('user-name')).sendKeys(username);
  await this.driver.findElement(By.id('password')).sendKeys(password);
  await this.driver.findElement(By.id('login-button')).click();
});

Then('I should be redirected to the inventory page', async function () {
  await this.driver.wait(until.urlContains('inventory.html'), 5000);
  const url = await this.driver.getCurrentUrl();
  expect(url).to.include('inventory.html');
});

Then('the products list should be visible', async function () {
  const inventoryList = await this.driver.wait(until.elementLocated(By.className('inventory_list')), 5000);
  const isDisplayed = await inventoryList.isDisplayed();
  expect(isDisplayed).to.be.true;
});

// --- Sad Path Login Steps ---

Then('I should see an error message containing {string}', async function (errorMessage) {
  const errorElement = await this.driver.wait(until.elementLocated(By.css('[data-test="error"]')), 5000);
  const text = await errorElement.getText();
  expect(text).to.include(errorMessage);
});

// --- Cart & Checkout Steps ---

Given('I am logged in as {string}', async function (username) {
  const url = await this.driver.getCurrentUrl();
  if (!url.includes('inventory.html')) {
     await this.driver.findElement(By.id('user-name')).sendKeys(username);
     await this.driver.findElement(By.id('password')).sendKeys('secret_sauce');
     await this.driver.findElement(By.id('login-button')).click();
     await this.driver.wait(until.urlContains('inventory.html'), 5000);
  }
});

When('I add the item {string} to the cart', async function (itemName) {
  const xpath = `//div[text()='${itemName}']/ancestor::div[@class='inventory_item']//button`;
  const itemButton = await this.driver.findElement(By.xpath(xpath));
  await itemButton.click();
});

Then('the cart badge should show {string}', async function (count) {
  const badge = await this.driver.findElement(By.className('shopping_cart_badge'));
  const text = await badge.getText();
  expect(text).to.equal(count);
});

When('I proceed to checkout with details {string} {string} {string}', async function (firstName, lastName, zip) {
  // Go to Cart
  await this.driver.findElement(By.className('shopping_cart_link')).click();
  
  // Click Checkout
  await this.driver.wait(until.elementLocated(By.id('checkout')), 5000).click();
  
  // Fill Information
  await this.driver.wait(until.elementLocated(By.id('first-name')), 5000).sendKeys(firstName);
  await this.driver.findElement(By.id('last-name')).sendKeys(lastName);
  await this.driver.findElement(By.id('postal-code')).sendKeys(zip);
  
  // Continue
  await this.driver.findElement(By.id('continue')).click();
  
  // Finish
  await this.driver.wait(until.elementLocated(By.id('finish')), 5000).click();
});

Then('I should see the order confirmation {string}', async function (message) {
  const header = await this.driver.wait(until.elementLocated(By.className('complete-header')), 5000);
  const text = await header.getText();
  expect(text).to.equal(message);
});