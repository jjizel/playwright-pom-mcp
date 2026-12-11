import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { TablesPage } from '../pages/tables.page';

test('[TABLE-002] shows dynamic table headers and data rows', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const tables = new TablesPage(page);

  for (const header of ['Name', 'Memory (MB)', 'CPU (%)', 'Network (Mbps)', 'Disk (MB/s)']) {
    await expect(tables.dynamicTable.getByRole('columnheader', { name: header, exact: true })).toBeVisible();
  }
  expect(await tables.dynamicTable.getByRole('row').count()).toBeGreaterThan(1);
});

test('[TABLE-003] changes product rows when a pagination link is selected', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const tables = new TablesPage(page);

  await expect(tables.products.getByRole('row', { name: /1\s+Smartphone\s+\$10\.99/ })).toBeVisible();
  await tables.selectProductPage(2);
  await expect(tables.products.getByRole('row', { name: /6\s+Bluetooth Speaker\s+\$9\.99/ })).toBeVisible();
});
