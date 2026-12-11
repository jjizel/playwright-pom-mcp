import { expect, test } from '@playwright/test';
import { DataEntryPage } from '../pages/data-entry.page';
import { HomePage } from '../pages/home.page';

test('[FORM-001] accepts text, radio, checkbox, and selection input', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const form = new DataEntryPage(page);

  await form.name.fill('Taylor Test');
  await form.email.fill('taylor@example.test');
  await form.phone.fill('1234567890');
  await form.address.fill('10 Example Street');
  await form.female.check();
  await form.monday.check();
  await form.country.selectOption({ label: 'Brazil' });
  await form.colors.selectOption([{ label: 'Blue' }, { label: 'White' }]);
  await form.animals.selectOption({ label: 'Elephant' });

  await expect(form.name).toHaveValue('Taylor Test');
  await expect(form.email).toHaveValue('taylor@example.test');
  await expect(form.phone).toHaveValue('1234567890');
  await expect(form.address).toHaveValue('10 Example Street');
  await expect(form.female).toBeChecked();
  await expect(form.monday).toBeChecked();
  await expect(form.country).toHaveValue('brazil');
  await expect(form.colors.locator('option:checked')).toHaveText(['Blue', 'White']);
  await expect(form.animals.locator('option:checked')).toHaveText('Elephant');
});

test('[DATE-001] selects dates in both calendars and submits a date range', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const form = new DataEntryPage(page);

  await form.selectCalendarDay(form.firstDate, '15');
  await expect(form.firstDate).toHaveValue(/^\d{2}\/\d{2}\/\d{4}$/);

  await form.selectCalendarDay(form.secondDate, '15');
  await expect(form.secondDate).toHaveValue(/^\d{2}\/\d{2}\/\d{4}$/);

  await form.startDate.fill('2026-12-10');
  await form.endDate.fill('2026-12-20');
  await form.dateRange.getByRole('button', { name: 'Submit', exact: true }).click();
  await expect(page.getByText('You selected a range of 10 days.')).toBeVisible();
});

test('[UPLOAD-001] accepts single and multiple file selections', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();

  const singleFile = page.locator('#singleFileInput');
  const multipleFiles = page.locator('#multipleFilesInput');
  await singleFile.setInputFiles({
    name: 'single-test.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('Playwright single-file test'),
  });
  await multipleFiles.setInputFiles([
    {
      name: 'first-test.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('First Playwright test file'),
    },
    {
      name: 'second-test.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('Second Playwright test file'),
    },
  ]);

  await expect(singleFile).toHaveValue(/single-test\.txt$/);
  await expect(multipleFiles).toHaveValue(/first-test\.txt$/);
});
