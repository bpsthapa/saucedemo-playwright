# Architecture and Key Decisions

```
tests/  ──uses──▶  fixtures/  ──creates──▶  pages/
   │
   └──reads──▶  test-data/
```

| Topic | Decision | Why |
|---|---|---|
| Structure | **Page Object Model**: one class per screen in `pages/` | If the website changes, you fix one file, not every test |
| Fixtures | `fixtures/fixtures.js` gives each test its page objects | Tests stay short; no repeated setup code |
| Test data | Everything in `test-data/testData.js` | One place to change users, products or expected messages |
| Locators | `getByTestId` (the site's `data-test` attributes), and `getByRole` for buttons | Stable: they don't break when styling or layout changes |
| Waiting | No `waitForTimeout` / sleeps | Playwright waits for elements automatically, and `expect(...)` retries until the condition is met |
| Assertions | Check URL, page title, text, counts and prices | Each test proves the step really worked |
| Failure diagnostics | Screenshot, video and trace saved only when a test fails | Shows exactly what went wrong without slowing down passing runs |
| Reporting | Playwright HTML report + Allure report | HTML for quick debugging, Allure for sharing results |
| Parallel & browsers | `fullyParallel: true`; Google Chrome for now (Firefox/WebKit ready to switch on in the config) | Faster runs; more browsers can be added with one line |
| Independence | Every test logs in and sets up its own state | Tests can run in any order, in parallel, without affecting each other |

Kept out on purpose to stay simple: extra layers (flows, helpers), custom loggers and environment files.
These can be added later if the suite grows.
