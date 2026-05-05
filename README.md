Playwright Test Project
Setup Instructions

Follow these steps to install dependencies and run tests.

1 Clone the repository
```bash
git clone https://github.com/vanoleksii/todotest
```

2 Open the project in VS Code

3 Install dependencies in todotest folder

Initialize the project and install Playwright test runner:
```bash
npm init -y
```

Creates a package.json file with default settings.

```bash
npm i -D @playwright/test
```

Installs Playwright Test framework as a development dependency.
```bash
npx playwright install
```

Downloads required browser binaries (Chromium, Firefox, WebKit).

4 Run tests
```bash
npx playwright test
```

Runs all tests in the project.

Test Results

After execution, you will get:

2 passed tests
1 failed test

The failed test is related to UI task creation.

This failure is expected and documented as a known issue:

Bug reference: bugs_report → Issue#009

The bug causes task creation via UI to fail.