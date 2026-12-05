const {
  After,
  Before,
  setDefaultTimeout,
  setWorldConstructor,
} = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

setDefaultTimeout(30 * 1000);

class CustomWorld {
  constructor({ parameters }) {
    this.parameters = parameters || {};
  }
}

setWorldConstructor(CustomWorld);

Before(async function () {
  this.browser = await chromium.launch({
    headless: this.parameters.headless,
  });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();

  fs.mkdirSync(path.join(process.cwd(), 'reports', 'screenshots'), {
    recursive: true,
  });
});

After(async function ({ result }) {
  if (result?.status === 'FAILED' && this.page) {
    const safeName = (result.pickle?.name || 'bdd-scenario')
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/^-|-$/g, '')
      .toLowerCase();
    const screenshotPath = path.join(
      process.cwd(),
      'reports',
      'screenshots',
      `${safeName}.png`,
    );
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
  }

  if (this.context) {
    await this.context.close();
  }
  if (this.browser) {
    await this.browser.close();
  }
});

