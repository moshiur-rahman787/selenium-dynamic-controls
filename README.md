# Selenium Dynamic Controls Automation

A JavaScript-based Selenium WebDriver automation project that tests dynamic web elements on [The Internet - Dynamic Controls](https://the-internet.herokuapp.com/dynamic_controls).

## Project Overview

This project automates two test scenarios using Selenium WebDriver:

### Test 1: Remove the Checkbox

- Locate and click the Remove button.
- Wait until the checkbox is removed from the page.
- Verify that the message `It's gone!` appears.
- Verify that the checkbox no longer exists.

### Test 2: Enable the Text Field

- Verify that the text field is initially disabled.
- Click the Enable button.
- Wait until the text field becomes enabled.
- Enter a name into the text field.
- Verify the entered name and the message `It's enabled!`.

## Technologies Used

- JavaScript
- Node.js
- Selenium WebDriver
- Google Chrome

## Project Structure

```text
selenium-dynamic-controls/
│
├── pages/
│   └── DynamicControls.js
│
├── tests/
│   ├── RemoveCheckboxTest.js
│   ├── EnableTextFieldTest.js
│   └── runTests.js
│
├── screenshots/
│   └── test-results.png
│
├── Base.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/moshiur-rahman787/selenium-dynamic-controls.git
```

2. Navigate to the project folder:

```bash
cd selenium-dynamic-controls
```

3. Install the project dependencies:

```bash
npm install
```

Make sure Google Chrome is installed on your computer.

## Running the Tests

Execute both tests using:

```bash
npm test
```

Each test starts with a fresh browser session and closes its session after completion.

## Test Evidence

The following screenshot demonstrates both automated tests passing successfully.

![Terminal output showing both tests passing](screenshots/test-results.png)

## Automation Practices

- Used explicit waits to synchronize with dynamic web elements.
- Avoided Selenium's fixed `driver.sleep()` method.
- Executed each test independently using a fresh browser session.
- Organized browser setup, page interactions, and test execution into separate files.
- Used Git's `.gitignore` to exclude the `node_modules` directory.

## Author

I created this project as a Selenium WebDriver automation practice assignment.
