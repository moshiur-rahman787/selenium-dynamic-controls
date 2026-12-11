import { DynamicControls } from "../pages/DynamicControls.js";

export async function runRemoveCheckboxTest() {
  const page = new DynamicControls();

  try {
    // Open a fresh browser and page
    await page.browserOpen();

    // Execute Test 1
    await page.removeCheckboxAndVerify();

    console.log("TEST 1 PASSED: Remove checkbox.");
  } finally {
    // Close this test's browser session
    await page.browserClose();
  }
}
