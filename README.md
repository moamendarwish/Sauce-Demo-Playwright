# Swag Labs E2E Tests with Playwright

[![Playwright Tests](https://github.com/moamendarwish/Sauce-Demo-Playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/moamendarwish/Sauce-Demo-Playwright/actions/workflows/playwright.yml)

End-to-end test framework for [saucedemo.com](https://www.saucedemo.com), written in TypeScript with the Page Object Model, and authored with [Playwright CLI](https://github.com/microsoft/playwright-cli) skills and Claude Code.

![Playwright HTML report with all tests passing](docs/report.png)

## What it shows

- **Page Object Model** with reusable components (header, product list), injected through Playwright fixtures
- **Test data kept apart from tests**, typed, and used for data-driven cases
- **Test-first workflow**: plan, failing test, implementation, visible in the git history
- **Shared login** through a setup project and `storageState`
- **Resilient locators** (`getByRole`, `getByTestId`) and web-first assertions, with no hard waits
- **Cross-browser CI** on Chromium, Firefox and WebKit with linting, type checks and HTML reports

## Coverage

| Area           | Tests | Scenarios                                                        |
| -------------- | ----: | ---------------------------------------------------------------- |
| Authentication |     8 | Sign in, rejected logins, protected pages, logout                |
| Inventory      |     6 | Catalogue, four sort orders, product details                     |
| Cart           |     5 | Add, remove, badge count, persistence                            |
| Checkout       |     5 | Complete order, required fields, item total, tax and order total |

## Getting started

### With Docker (no Node.js or browsers needed)

Requires only [Docker](https://docs.docker.com/get-docker/).

```bash
docker compose run --rm --build tests
```

This builds an image from the official Playwright image (Node.js plus Chromium, Firefox and WebKit) and runs the whole suite. The HTML report is written to `playwright-report/` on your machine; open `playwright-report/index.html` in a browser, or run `npx playwright show-report` if you have Node.js. Anything after `tests` is passed to `playwright test`:

```bash
docker compose run --rm --build tests --project=chromium
docker compose run --rm --build tests --grep @smoke
```

A `.env` file, if you have one, is picked up automatically.

### Locally

Requires Node.js 20.12 or newer.

```bash
npm ci
npx playwright install
npm test
```

| Command              | Description                     |
| -------------------- | ------------------------------- |
| `npm test`           | All tests on all three browsers |
| `npm run test:smoke` | Critical paths only (`@smoke`)  |
| `npm run test:ui`    | Playwright UI mode              |
| `npm run report`     | Open the last HTML report       |
| `npm run lint`       | ESLint and Prettier checks      |
| `npm run typecheck`  | TypeScript check                |

The defaults work as they are. To point the suite elsewhere, copy `.env.example` to `.env`.

## Project structure

```
specs/          Test plans, one per feature
src/pages/      Page objects: locators and user actions
src/components/ UI parts shared between pages
src/fixtures/   Fixtures that provide page objects to tests
test-data/      Users, products, messages, routes
tests/          Specs by feature, auth setup and seed test
```

Conventions: page objects do not assert, tests do not build locators, and expected values come from `test-data/`.

## Workflow

Each feature was built in this order:

1. **Plan**: describe the scenarios in `specs/`.
2. **Red**: write the tests against stubbed page objects and watch them fail.
3. **Green**: implement the page objects until the tests pass.

The app under test already existed, so this is test-first development of the automation framework rather than of the product. `git log --oneline` shows the red and green commits.

### Exploring with Playwright CLI

The Playwright CLI skill in `.claude/skills/` (installed with `playwright-cli install --skills`) drives a real browser from the terminal to find locators and confirm behaviour:

```bash
npm install -g @playwright/cli

# Terminal 1: run the seed test, paused
npx playwright test tests/seed.spec.ts --project=chromium --debug=cli

# Terminal 2: attach with the session name printed above
playwright-cli attach tw-XXXXXX
playwright-cli pause-at tests/seed.spec.ts:7
playwright-cli snapshot
```

## A flaky test worth knowing about

The app updates the URL before it renders the product page, so asserting the URL was not enough and two tests failed intermittently. Running the suite with `--repeat-each=3` exposed it. The tests now wait for an element that exists only on the product page.
