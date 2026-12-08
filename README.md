# Automated Regression Testing with Playwright

Demo project for the **Automated regression testing (Web UI testing)** topic.
It shows how [Playwright](https://playwright.dev) can be used to run a regression test suite
against a web application, so that any change that breaks an existing feature is detected immediately.

## What is in this repository

| Path | Description |
| --- | --- |
| `app/` | **Mini Shop**, a tiny web store (login, products, cart, total) used as the application under test |
| `server.js` | Minimal static server for the app (no dependencies) |
| `tests/shop.spec.ts` | The regression test suite (5 tests) |
| `playwright.config.ts` | Playwright configuration: 3 browsers, HTML report, traces and videos on failure |
| `.github/workflows/playwright.yml` | GitHub Actions workflow that runs the suite on every push and pull request |

## Requirements

- [Node.js](https://nodejs.org) 20 or newer
- Git

## Installation

```bash
git clone https://github.com/<your-user>/playwright-regression-demo.git
cd playwright-regression-demo
npm install
npx playwright install --with-deps
```

## Running the tests

```bash
npm test                 # run the whole suite in Chromium, Firefox and WebKit
npm run test:headed      # watch the tests run in a visible Chrome window
npm run test:ui          # open Playwright UI mode
npm run report           # open the HTML report of the last run
```

You don't need to start the app yourself: Playwright starts it automatically
(see `webServer` in `playwright.config.ts`). To open the app manually, run `npm start`
and go to http://localhost:3000. Login: `student` / `playwright123`.

## Reproducing a regression

1. Run `npm test`. All 15 tests (5 tests x 3 browsers) pass. This is the baseline.
2. Open `app/app.js` and find the line marked `REGRESSION DEMO`:
   ```js
   total += item.price; // REGRESSION DEMO
   ```
   Change `+=` to `=` and save. This simulates a developer introducing a bug.
3. Run `npm test` again. The test **"cart total is calculated correctly"** fails:
   ```
   Expected: "Total: $45"
   Received: "Total: $15"
   ```
   All other tests still pass, so we know exactly which feature broke.
4. Run `npm run report` to see the failure with a screenshot, a video and the trace.
5. Change `=` back to `+=` and run `npm test`. Everything is green again.

## Continuous integration

The workflow in `.github/workflows/playwright.yml` runs the regression suite automatically on
every push and pull request to `main`. Results appear in the **Actions** tab of the repository,
and the HTML report is uploaded as an artifact.

## Generating tests by recording

```bash
npm start            # in one terminal
npm run codegen      # in another terminal
```

Click through the app and Playwright writes the test code for you.

## Resources

- Playwright documentation: https://playwright.dev/docs/intro
- Playwright on GitHub: https://github.com/microsoft/playwright
- Visual comparisons: https://playwright.dev/docs/test-snapshots
- CI setup: https://playwright.dev/docs/ci-intro
