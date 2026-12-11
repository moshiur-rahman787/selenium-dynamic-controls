import { Builder, Browser } from "selenium-webdriver";

export class Base {
  constructor() {
    this.driver = new Builder().forBrowser(Browser.CHROME).build();
  }

  // Open browser and navigate to the website
  async browserOpen() {
    await this.driver.manage().window().maximize();

    await this.driver.get(
      "https://the-internet.herokuapp.com/dynamic_controls",
    );
  }

  // Close browser
  async browserClose() {
    if (this.driver) {
      await this.driver.quit();
    }
  }
}
