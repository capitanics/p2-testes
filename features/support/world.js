const { setWorldConstructor, World, After, Before, setDefaultTimeout } = require('@cucumber/cucumber');
const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

setDefaultTimeout(30 * 1000);

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.driver = null;
  }
}

setWorldConstructor(CustomWorld);

Before(async function () {
  const options = new chrome.Options();
  options.addArguments('--headless');
  options.addArguments('--no-sandbox');
  options.addArguments('--disable-dev-shm-usage');
  options.addArguments('--window-size=1920,1080');

  this.driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();
});

After(async function () {
  if (this.driver) {
    await this.driver.quit();
  }
});
