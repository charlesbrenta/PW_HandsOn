# PW_HandsOn — Advanced Playwright Automation Framework

A TypeScript-based end-to-end and API test automation framework built on
[Playwright](https://playwright.dev/), with Allure reporting, ESLint/Prettier tooling, and a
Winston-based logger. Built incrementally as a hands-on learning project — see
[`docx/phase one/prompts.md`](./docx/phase%20one/prompts.md) for the prompt-by-prompt log of how
the tooling in this repo was set up.

## Folder structure

```
PW_HandsOn/
├── .github/
│   └── workflows/
│       └── playwright.yml      # CI: installs deps/browsers and runs the suite on push/PR
├── docx/
│   └── phase one/
│       └── prompts.md          # Phase 1 prompt log — reference for students
├── src/
│   ├── api/                    # API clients / request helpers used by API tests
│   ├── config/                 # Environment & runtime configuration
│   ├── fixtures/               # Custom Playwright fixtures (test.extend)
│   ├── pages/                  # Page Object Model classes
│   ├── testData/               # Static test data and data builders
│   ├── tests/                  # Spec files (*.spec.ts)
│   └── utils/                  # Shared utilities (e.g. the Winston logger)
├── eslint.config.js            # ESLint flat config (typescript-eslint recommended rules)
├── playwright.config.ts        # Playwright projects, reporters, timeouts, trace/video config
├── tsconfig.json                # Compiles/typechecks everything under src/
├── package.json
└── README.md
```

## Prerequisites

- Node.js (LTS)
- npm

## Setup

```bash
npm install
npx playwright install --with-deps
```

## Running tests

| Script | What it does |
| --- | --- |
| `npm test` | Run the full suite (all projects) headless |
| `npm run test:headed` | Run headed |
| `npm run test:ui` | Open Playwright's UI mode |
| `npm run test:chromium` | Run only the `chromium` project |
| `npm run test:firefox` | Run only the `firefox` project |
| `npm run test:debug` | Run with the Playwright inspector |
| `npm run test:e2e` | Run tests tagged `@e2e` |
| `npm run test:p0` | Run tests tagged `@p0` |
| `npm run test:p1` | Run tests tagged `@p1` |

Tag tests by including the tag in the test title, e.g. `test('user can log in @e2e @p0', ...)`.

## Reports

| Script | What it does |
| --- | --- |
| `npm run test:report` | Open the last HTML report |
| `npm run test:report:ci` | Serve the HTML report on `0.0.0.0:9323` (for CI/remote viewing) |
| `npm run test:allure` | Run tests with the Allure reporter (writes `allure-results/`) |
| `npm run allure:generate` | Build the Allure HTML report into `allure-report/` |
| `npm run allure:open` | Open the generated Allure report |
| `npm run test:allure-report` | Run tests, generate, and open the Allure report in one step |

## Code quality

| Script | What it does |
| --- | --- |
| `npm run lint` | Lint `src/` with ESLint |
| `npm run lint:fix` | Lint and auto-fix |
| `npm run typecheck` | Type-check without emitting (`tsc --noEmit`) |
| `npm run format` | Format the repo with Prettier |
| `npm run format:check` | Check formatting without writing |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm run clean` | Remove `dist/`, `playwright-report/`, `test-results/`, `allure-results/`, `allure-report/` |

## CI

[`.github/workflows/playwright.yml`](./.github/workflows/playwright.yml) installs dependencies
and browsers and runs `npx playwright test` on every push/PR to `main`/`master`, uploading the
HTML report as a build artifact.
