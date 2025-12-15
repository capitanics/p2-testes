const { Given, When, Then } = require('@cucumber/cucumber');
const { By, until } = require('selenium-webdriver');
const { expect } = require('chai');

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

Given('I am logged in as {string}', async function (username) {
  const url = await this.driver.getCurrentUrl();
  if (!url.includes('inventory.html')) {
     // If not already on inventory, try to login. 
     // Note: If we are already on login page (from Background), we just login.
     // If we are somewhere else, we might need to go to login. 
     // Usually Background runs before this, so we are on login page.
     await this.driver.findElement(By.id('user-name')).sendKeys(username);
     await this.driver.findElement(By.id('password')).sendKeys('secret_sauce');
     await this.driver.findElement(By.id('login-button')).click();
     await this.driver.wait(until.urlContains('inventory.html'), 5000);
  }
});

When('I add the item {string} to the cart', async function (itemName) {
  // Using XPath to find the button inside the item container
  const xpath = `//div[text()='${itemName}']/ancestor::div[@class='inventory_item']//button`;
  const itemButton = await this.driver.findElement(By.xpath(xpath));
  await itemButton.click();
});

Then('the cart badge should show {string}', async function (count) {
  const badge = await this.driver.findElement(By.className('shopping_cart_badge'));
  const text = await badge.getText();
  expect(text).to.equal(count);
});
