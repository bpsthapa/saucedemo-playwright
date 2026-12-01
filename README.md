# SauceDemo Playwright Tests

This project uses Playwright to test the SauceDemo website. It covers login, products, cart,
checkout, and the full purchase journey.

## Requirements

- Node.js 18.18 or newer
- npm
- Java, only if you want to generate an Allure report

## Get started

Install the project dependencies and browser:

```bash
npm install
npx playwright install
```

Run the tests:

```bash
npm test
```

This runs the tests in Chromium, Firefox, WebKit, and a mobile Chrome project. To run a smaller
set:

```bash
npm run test:chromium   # Chromium only
npm run test:smoke      # Tests tagged @smoke
npm run test:negative   # Tests tagged @negative
npm run test:list       # List tests without running them
```

## View reports

Test runs create reports in the `reports/` folder:

```bash
npm run report:html     # Open the Playwright report
npm run report:allure   # Generate and open the Allure report (Java required)
```

Run the tests before opening a report so it has results to display.

## Test files

All test files are directly inside `tests/`:

- `auth.setup.js` signs in and saves the browser session.
- `auth.spec.js`, `inventory.spec.js`, `cart.spec.js`, and `checkout.spec.js` cover individual areas.
- `purchase-journey.spec.js` covers a complete purchase.

Page objects, test fixtures, and test data are in `src/`. See
[`docs/TEST_CASES.md`](docs/TEST_CASES.md) for the test scenarios and
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for project structure details.

## Optional configuration

The project uses these defaults. Override them with environment variables when needed:

| Variable | Default | Purpose |
|---|---|---|
| `BASE_URL` | `https://www.saucedemo.com` | Website to test |
| `SAUCE_PASSWORD` | `secret_sauce` | SauceDemo account password |
| `WORKERS` | Playwright default | Number of parallel workers |
| `RETRIES` | 0 locally, 2 in CI | Retry failed tests |
| `HEADLESS` | `true` | Set to `false` to show the browser |
