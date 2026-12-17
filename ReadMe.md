Playwright AI-Driven Automation
A Playwright automation project demonstrating structured, maintainable test design using JavaScript.

Overview
This project includes:

Organized test structure
Separate specs and test plans
Reusable test patterns
Playwright configuration setup
Project Structure
specs/ – Spec definitions
test-plans/ – Test planning files
tests/ – Test cases
playwright.config.js – Playwright configuration
package.json – Project dependencies
Installation
git clone https://github.com/vijaya1123/PlaywrightEcommerceFrameWork.git

npm install

npx playwright install

Run Tests
npx playwright test

node_modules
playwright.config.js
package.json
package-lock.json
tests/ example.spec.js
tests-examples/ demo-todo-app.spec.js
dotenv Package Installation Command
npm install dotenv --save
csv-parse Package Installation Command
npm install csv-parse
faker-js plugin for test data generation
npm install @faker-js/faker --save-dev
luxon plugin for custom dates
npm install --save luxon
Playwright Important Commands
npx playwright install

Install Browsers manually.
npx playwright test

Runs the end-to-end tests.
npx playwright test --ui

Starts the interactive UI mode.
npx playwright test --project=chromium

Runs the tests only on Desktop Chrome.
npx playwright test example

Runs the tests in a specific file.
npx playwright test --debug

Runs the tests in debug mode.
npx playwright codegen

Auto generate tests with Codegen.
We suggest that you begin by typing:

npx playwright test
And check out the following files:
.\tests\example.spec.js - Example end-to-end test
.\tests-examples\demo-todo-app.spec.js - Demo Todo App end-to-end tests
.\playwright.config.js - Playwright Test configuration
Allure Report with Playwright [Screenshots, Videos & Traces]
Step1: Install Allure Report command-line tool

npm install --save-dev allure-commandline
Step2: Install the Allure Playwright adapter.

npm install --save-dev allure-playwright
Step3: Add below config in playwright.config.js file.

reporter:[
['html'],
['allure-playwright']
],
Step4: Run Playwright tests.

npx playwright test
Step5: Generate Allure Report

npx allure serve allure-results
image


Notes
This repository does not use GitHub Actions. Tests do not run automatically on push. Created for educational purposes.

Author
Brett Skiff