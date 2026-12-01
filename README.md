# SauceDemo – Playwright Tests

Automated tests for the shopping flow on https://www.saucedemo.com:
login → products → cart → checkout → order confirmation.

Built with **Playwright + JavaScript**. Reports: **Playwright HTML** and **Allure**.

## Setup

You need **Node.js 18+**. For the Allure report you also need **Java**.

```bash
npm install
npx playwright install chrome
```

## Run the tests

Tests run in **Google Chrome**, in parallel, with the browser visible by default.

```bash
npm test                 # run all tests
npm run test:headed      # explicitly run with the browser visible
npm run test:smoke       # only @smoke tests (main happy path)
npm run test:negative    # only @negative tests
npm run test:login       # only @login tests

```

Each npm test command clears old Allure results so the report reflects the latest run.

### Tags

| Tag | Meaning |
|---|---|
| `@smoke` | Main happy-path checks |
| `@negative` | Error / invalid-input checks |
| `@login`, `@inventory`, `@cart`, `@checkout` | Feature area |

Run any tag with `npx playwright test --grep @cart`.

To add Firefox or Safari (WebKit) later, uncomment them in `playwright.config.js`.

## View the reports

```bash
npm run report           # Playwright HTML report
npm run report:allure    # Allure report (needs Java)
# npm run allure:report  # Alias for the same command
```

Screenshots, videos and traces are saved automatically when a test fails and are shown in both reports.

## Project structure

```
pages/        Page objects – one file per screen, holds locators and actions
fixtures/     Gives each test ready-made page objects
test-data/    Users, products, customer details and expected messages
tests/        The test files
docs/         Test cases, execution report, architecture notes
```

## Adding a test

1. Add any new data to `test-data/testData.js`.
2. If you need a new element, add it to the right file in `pages/`.
3. Write the test in `tests/`, importing `test` and `expect` from `fixtures/fixtures.js`.

## Documents

- [Test cases](docs/TEST_CASES.md)
- [Test execution report](docs/TEST_EXECUTION_REPORT.md)
- [Architecture and key decisions](docs/ARCHITECTURE.md)
