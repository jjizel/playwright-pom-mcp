import { type Locator, type Page } from '@playwright/test';

export class TablesPage {
  readonly staticBooks: Locator;
  readonly dynamicTable: Locator;
  readonly products: Locator;
  readonly pagination: Locator;

  constructor(page: Page) {
    this.staticBooks = page.getByRole('table').filter({
      has: page.getByRole('columnheader', { name: 'BookName', exact: true }),
    });
    this.dynamicTable = page.locator('#taskTable');
    this.products = page.locator('#productTable');
    this.pagination = page.locator('#pagination');
  }

  async selectProductPage(pageNumber: number): Promise<void> {
    await this.pagination.getByRole('link', { name: String(pageNumber), exact: true }).click();
  }
}
