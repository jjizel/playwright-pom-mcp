# playwright-pom-mcp

Browser automation examples using Playwright Test, TypeScript, and the Page
Object Model (POM), with Allure reporting and Gherkin test-case documentation.

## Project status

The current suite automates the public
[Automation Testing Practice](https://testautomationpractice.blogspot.com/)
site. Tests run directly with Playwright Test. MCP-assisted QA is part of the
repository's direction, but this codebase does not currently include a
project-specific MCP server or client.

## Technology

- Playwright Test
- TypeScript
- Page Object Model
- Allure Report

## Requirements

- Node.js and npm
- Java 8 or later to generate and open the Allure report
- Playwright-managed Chromium, or Microsoft Edge as a local fallback

## Getting started

Install the project dependencies and Playwright's Chromium browser:

```powershell
npm install
npx playwright install chromium
```

If Chromium cannot be downloaded and Microsoft Edge is installed, select Edge
for the current PowerShell session:

```powershell
$env:PLAYWRIGHT_CHANNEL = "msedge"
```

## Run the tests

```powershell
npm test
npm run typecheck
```

The Playwright run writes Allure result files to `allure-results`. Generate and
open the HTML report with:

```powershell
npm run allure:generate
npm run allure:open
```

The generated report is in `allure-report`. To view it inside VS Code, open
`allure-report/index.html` and use **Show Preview** from Microsoft's Live
Preview extension.

## Test coverage

The suite currently contains 26 independent scenarios covering:

- page sections, navigation, and the data-entry form
- date pickers, date ranges, and local file selection
- static, dynamic, and paginated tables
- browser alerts, confirmation dialogs, prompts, and popups
- hover menus, double-click, drag and drop, and a range slider
- SVG shapes, an incrementally loaded dropdown, labels, and footer links
- form sections and controls in nested Shadow DOM

Test IDs, titles, and BDD/Gherkin scenarios are documented in
[`docs/casos-de-teste.md`](docs/casos-de-teste.md).

## Design and test boundaries

- Page Objects keep reusable page and widget locators separate from test
  scenarios.
- Test names use the IDs documented in the Gherkin case list.
- Upload checks select synthetic in-memory files; they do not send files to a
  server.
- Dynamic resource measurements and visitor statistics are not asserted as
  fixed values.
- External links are checked by their declared destinations. Popup tests check
  the opened destination without depending on the external page finishing its
  load.
- The site section titled “Tabs” currently displays a Wikipedia search field,
  not a tab-switching component.

## Project structure

```text
pages/                    Page Objects
tests/                    Playwright scenarios
docs/casos-de-teste.md    Test cases and Gherkin
playwright.config.ts      Playwright and Allure configuration
tsconfig.json             TypeScript configuration
allure-results/           Generated Allure test data
allure-report/            Generated HTML report
```

The repository includes an MIT `LICENSE`.
