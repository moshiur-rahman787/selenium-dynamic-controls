import { DynamicControls } from "../pages/DynamicControls.js";

export async function runEnableTextFieldTest() {
  const page = new DynamicControls();

  try {
    // Open a fresh browser and page
    await page.browserOpen();

    // Execute Test 2
    await page.enableTextFieldAndEnterName("MD Moshiur Rahman");

    console.log("TEST 2 PASSED: Enable text field.");
  } finally {
    // Close this test's browser session
    await page.browserClose();
  }
}
