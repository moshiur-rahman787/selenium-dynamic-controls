import { runRemoveCheckboxTest } from "./RemoveCheckboxTest.js";
import { runEnableTextFieldTest } from "./EnableTextFieldTest.js";

let passed = 0;
let failed = 0;

// Test 1
console.log("\n========== TEST 1 ==========");

try {
  await runRemoveCheckboxTest();
  passed++;
} catch (error) {
  failed++;
  console.error("TEST 1 FAILED:", error.message);
}

// Test 2
console.log("\n========== TEST 2 ==========");

try {
  await runEnableTextFieldTest();
  passed++;
} catch (error) {
  failed++;
  console.error("TEST 2 FAILED:", error.message);
}

// Final summary
console.log("\n========== TEST SUMMARY ==========");
console.log("Passed:", passed);
console.log("Failed:", failed);

if (failed > 0) {
  process.exitCode = 1;
}
