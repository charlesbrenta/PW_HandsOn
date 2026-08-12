# Phase 1 — Prompt Log

This is a chronological record of the prompts used to build out this Playwright + TypeScript
framework's tooling with Claude Code, along with what each one produced. It's meant as a
learning reference for students who want to see how the framework's `package.json`,
`tsconfig.json`, `eslint.config.js`, and `playwright.config.ts` were shaped through iterative
prompting — not a tutorial on Playwright itself.

## 1. Add npm script configurations

> in the package.json, can you please add all the different types of configuration?
> test with UI, test with chromium, test with firefox, test with debug, test with E2E,
> test with P0, test with report, test with LOR, test with report CI, linting type check
> format build clean

A clarifying question about the ambiguous items (`LOR`, and whether lint/build tooling should
be installed) was declined, so the request was re-scoped to a smaller, unambiguous list:

> test with UI, test with chromium, test with firefox, test with debug, test with E2E,
> test with allure report

**Result:** added `test:ui`, `test:chromium`, `test:firefox`, `test:debug`, `test:e2e`,
`test:allure`, `allure:generate`, `allure:open`, `test:allure-report`. Added
`allure-commandline` as a devDependency so Allure reports can be generated/opened locally.

## 2. Fill in the rest from a reference screenshot

> add missing configurations from this screenshot

(Screenshot of a more complete `package.json` scripts block.)

**Result:** added `test:p0`, `test:p1`, `test:report`, `test:report:ci`, `lint`, `lint:fix`,
`typecheck`, `format`, `format:check`, `build`, `clean`. Since none of the underlying tooling
existed yet, this also pulled in `eslint`, `prettier`, `typescript`, `typescript-eslint`, and
`rimraf` as devDependencies, and created `eslint.config.js` (flat config, required by ESLint 10)
and `tsconfig.json` from scratch. `typescript` was pinned to `^6.0.3` instead of the newer `7.x`
because `typescript-eslint`'s peer range doesn't support TS 7 yet. `clean` was switched from
`rm -rf` to `rimraf` so it works outside Git Bash (plain `npm run clean` on Windows spawns
`cmd.exe`, which has no `rm`).

## 3. Add a runtime dependency

> add winston logger dependency

**Result:** added `winston` to `dependencies`.

> add winston in devDependencies

**Result:** moved `winston` into `devDependencies` and dropped the now-empty `dependencies`
block.

## 4. Review the Playwright config like an SDET

> playwright.config.ts verify & validate this file as an sdet

**Result:** a review (no changes applied automatically), flagging: a `baseURL`/`webServer`
mismatch (baseURL pointed at `localhost:3000` with no server configured to run there), `baseURL`
being hardcoded instead of environment-driven, the default HTML reporter auto-opening a browser
tab (disruptive in CI), and a trailing-whitespace formatting issue.

> npx tsc --noEmit --skipLibCheck playwright.config.ts 2>&1 | head -40
> run

**Result:** ran the command and explained that the resulting "cannot find name `process`"
errors were an artifact of bypassing `tsconfig.json` by passing a single file to `tsc` directly
(TypeScript 6+ requires `--ignoreConfig` for that, which also drops the `types: ["node"]`
setting) — not a real bug. The project's own `npm run typecheck` (which uses `tsconfig.json`
properly) already passed clean.

## 5. Keep tsconfig in sync with the `src/` folder structure

> add src folder dirs to tsconfig file

**Result:** broadened `tsconfig.json`'s `include` from `src/tests/**/*.ts` to `src/**/*.ts` so
`api`, `config`, `fixtures`, `pages`, `testData`, and `utils` are all type-checked, not just
`tests`.

## 6. Document Phase 1 and publish

> can you please create a folder docx & add whatever has been done so far into the a folder
> phase one, and also update the parent README file with all the proper folder structure that
> we have done? It's an advanced framework that we have created.
> 1. In the phase one, you will add prompts.md file, which is whatever we have done so far, so
>    that students can take help from it.
> 2. Update the README file also.
> 3. You need to commit and push the code also.

**Result:** this file, plus a root `README.md` describing the framework's folder structure,
available scripts, and setup instructions; then an initial git commit (the project wasn't a git
repository yet) and a push to
[github.com/charlesbrenta/PW_HandsOn](https://github.com/charlesbrenta/PW_HandsOn).

---

### Takeaways for students

- Be specific about *why* a script exists (what tag/grep it filters on, what it generates) —
  vague names like `test:report` vs `test:allure-report` matter once the list gets long.
- When a prompt asks for tooling (lint/format/typecheck/build) that has no config in the repo
  yet, adding the npm script alone isn't enough — the underlying config file and dependency need
  to exist too, and should be verified by actually running the script.
- Peer-dependency conflicts (e.g. `typescript-eslint` vs `typescript@7`) are worth resolving by
  pinning to the newest *supported* version rather than forcing an install.
