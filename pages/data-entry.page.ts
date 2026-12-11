import { type Locator, type Page } from '@playwright/test';

export class DataEntryPage {
  readonly name: Locator;
  readonly email: Locator;
  readonly phone: Locator;
  readonly address: Locator;
  readonly female: Locator;
  readonly monday: Locator;
  readonly country: Locator;
  readonly colors: Locator;
  readonly animals: Locator;
  readonly firstDate: Locator;
  readonly secondDate: Locator;
  readonly startDate: Locator;
  readonly endDate: Locator;
  readonly dateRange: Locator;

  constructor(page: Page) {
    this.name = page.getByPlaceholder('Enter Name');
    this.email = page.getByPlaceholder('Enter EMail');
    this.phone = page.getByPlaceholder('Enter Phone');
    this.address = page.getByLabel('Address:');
    this.female = page.getByLabel('Female', { exact: true });
    this.monday = page.getByLabel('Monday', { exact: true });
    this.country = page.getByLabel('Country:');
    this.colors = page.getByLabel('Colors:');
    this.animals = page.getByLabel('Sorted List:');
    this.firstDate = page.locator('#datepicker');
    this.secondDate = page.locator('#txtDate');
    this.startDate = page.getByPlaceholder('Start Date');
    this.endDate = page.getByPlaceholder('End Date');
    this.dateRange = page.locator('.date-picker-box');
  }

  async selectCalendarDay(input: Locator, day: string): Promise<void> {
    await input.click();
    await this.pageCalendar(input).getByRole('link', { name: day, exact: true }).click();
  }

  private pageCalendar(input: Locator): Locator {
    return input.page().locator('#ui-datepicker-div');
  }
}
