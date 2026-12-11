import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { TablesPage } from '../pages/tables.page';

test('[HOME-001] shows the practice areas on the home page', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();

  await expect(page).toHaveTitle('Automation Testing Practice');
  const headings = [
    'Data Entry Form',
    'Upload Files',
    'Static Web Table',
    'Dynamic Web Table',
    'Pagination Web Table',
    'Tabs',
    'Dynamic Button',
    'Alerts & Popups',
    'Mouse Hover',
    'Double Click',
    'Drag and Drop',
    'Slider',
    'SVG Elements',
    'Scrolling DropDown',
    'Labels And Links',
    'Visitors',
    'Form',
    'Footer Links',
    'ShadowDOM',
  ];

  for (const heading of headings) {
    await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
  }
});

test('[TABLE-001] shows the static book table and observed records', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const tables = new TablesPage(page);

  await expect(tables.staticBooks.getByRole('columnheader')).toHaveText([
    'BookName',
    'Author',
    'Subject',
    'Price',
  ]);
  await expect(
    tables.staticBooks.getByRole('row', { name: /Learn Selenium\s+Amit\s+Selenium\s+300/ }),
  ).toBeVisible();
});
