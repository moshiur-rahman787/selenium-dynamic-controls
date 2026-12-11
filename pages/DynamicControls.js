import { By, until } from "selenium-webdriver";
import { Base } from "../Base.js";

export class DynamicControls extends Base {
  constructor() {
    super();

    // Test 1: Remove checkbox locators
    this.checkbox = By.id("checkbox");
    this.removeButton = By.css("#checkbox-example button");
    this.removeMessage = By.css("#checkbox-example #message");

    // Test 2: Enable text field locators
    this.textField = By.css("#input-example input[type='text']");
    this.enableButton = By.css("#input-example button");
    this.enabledMessage = By.css("#input-example #message");
  }

  // Test 1: Remove checkbox and verify
  async removeCheckboxAndVerify() {
    // Find checkbox before removal
    const checkboxElement = await this.driver.wait(
      until.elementLocated(this.checkbox),
      10000,
    );

    // Click Remove
    await this.driver.findElement(this.removeButton).click();

    // Wait until checkbox is removed from DOM
    await this.driver.wait(until.stalenessOf(checkboxElement), 10000);

    // Verify success message
    const message = await this.driver.wait(
      until.elementLocated(this.removeMessage),
      10000,
    );

    await this.driver.wait(until.elementTextIs(message, "It's gone!"), 10000);

    // Confirm checkbox no longer exists
    const remainingCheckbox = await this.driver.findElements(this.checkbox);

    if (remainingCheckbox.length !== 0) {
      throw new Error("Checkbox was not removed.");
    }

    console.log("PASS: Checkbox removed successfully.");
    console.log("PASS: It's gone! message displayed.");
  }

  // Test 2: Enable text field and enter name
  async enableTextFieldAndEnterName(name) {
    // Locate text field
    const input = await this.driver.wait(
      until.elementLocated(this.textField),
      10000,
    );

    // Verify initially disabled
    if (await input.isEnabled()) {
      throw new Error("Text field should initially be disabled.");
    }

    console.log("PASS: Text field is initially disabled.");

    // Click Enable
    await this.driver.findElement(this.enableButton).click();

    // Wait until text field becomes enabled
    await this.driver.wait(until.elementIsEnabled(input), 10000);

    // Enter name
    await input.sendKeys(name);

    // Verify entered value
    await this.driver.wait(
      async () => (await input.getAttribute("value")) === name,
      10000,
    );

    // Verify success message
    const message = await this.driver.wait(
      until.elementLocated(this.enabledMessage),
      10000,
    );

    await this.driver.wait(
      until.elementTextIs(message, "It's enabled!"),
      10000,
    );

    console.log("PASS: Text field is enabled.");
    console.log("PASS: Name entered successfully.");
    console.log("PASS: It's enabled! message displayed.");
  }
}
