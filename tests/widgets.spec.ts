import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { WidgetsPage } from '../pages/widgets.page';

test('[NAV-001] exposes the practice page in the primary navigation', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  await expect(widgets.primaryNavigation.getByRole('link', { name: 'PlaywrightPractice' })).toHaveAttribute(
    'href',
    'https://testautomationpractice.blogspot.com/p/playwrightpractice.html',
  );
});

test('[TAB-001] shows the search field in the section labelled Tabs', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  await expect(page.getByRole('heading', { name: 'Tabs', exact: true })).toBeVisible();
  await expect(widgets.tabsSearch).toBeVisible();
});

test('[DYNAMIC-001] toggles the dynamic button between START and STOP', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  await expect(widgets.dynamicButton).toHaveText('START');
  await widgets.dynamicButton.click();
  await expect(widgets.dynamicButton).toHaveText('STOP');
  await widgets.dynamicButton.click();
  await expect(widgets.dynamicButton).toHaveText('START');
});

test('[ALERT-001] displays the simple alert message', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  const dialogPromise = page.waitForEvent('dialog');
  const clickPromise = widgets.simpleAlertButton.click();
  const dialog = await dialogPromise;

  expect(dialog.type()).toBe('alert');
  expect(dialog.message()).toBe('I am an alert box!');
  await dialog.accept();
  await clickPromise;
});

test('[ALERT-002] records OK when the confirmation is accepted', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  const dialogPromise = page.waitForEvent('dialog');
  const clickPromise = widgets.confirmationButton.click();
  const dialog = await dialogPromise;
  expect(dialog.type()).toBe('confirm');
  await dialog.accept();
  await clickPromise;

  await expect(widgets.alertResult).toHaveText('You pressed OK!');
});

test('[ALERT-003] records Cancel when the confirmation is dismissed', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  const dialogPromise = page.waitForEvent('dialog');
  const clickPromise = widgets.confirmationButton.click();
  const dialog = await dialogPromise;
  expect(dialog.type()).toBe('confirm');
  await dialog.dismiss();
  await clickPromise;

  await expect(widgets.alertResult).toHaveText('You pressed Cancel!');
});

test('[ALERT-004] greets the name entered in the prompt', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  const dialogPromise = page.waitForEvent('dialog');
  const clickPromise = widgets.promptButton.click();
  const dialog = await dialogPromise;
  expect(dialog.type()).toBe('prompt');
  await dialog.accept('Taylor');
  await clickPromise;

  await expect(widgets.alertResult).toHaveText('Hello Taylor! How are you today?');
});

test('[POPUP-001] opens the new-tab destination', async ({ page, context }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  const popupPromise = context.waitForEvent('page');
  await widgets.newTabButton.click();
  const popup = await popupPromise;

  await expect(popup).toHaveURL(/^https:\/\/www\.pavantestingtools\.com\//);
  await popup.close();
});

test('[POPUP-002] opens the popup-window destination', async ({ page, context }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  const popupPromise = context.waitForEvent('page');
  await widgets.popupButton.click();
  const popup = await popupPromise;

  await expect(popup).toHaveURL(/^https:\/\/playwright\.dev\//);
  await popup.close();
});

test('[HOVER-001] reveals both menu options on hover', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  await widgets.hoverButton.hover();
  await expect(widgets.hoverMenu.getByRole('link', { name: 'Mobiles', exact: true })).toBeVisible();
  await expect(widgets.hoverMenu.getByRole('link', { name: 'Laptops', exact: true })).toBeVisible();
});

test('[DBL-001] copies the first field after a double-click', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  await widgets.sourceText.fill('Copy this text');
  await page.getByRole('button', { name: 'Copy Text', exact: true }).dblclick();

  await expect(widgets.copiedText).toHaveValue('Copy this text');
});

test('[DND-001] updates the target after a drag and drop', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  await widgets.dragSource.dragTo(widgets.dropTarget);

  await expect(widgets.dropTarget).toHaveText('Dropped!');
});

test('[SLIDER-001] updates the price range when the lower handle moves', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  await expect(widgets.sliderValue).toHaveValue('$75 - $300');
  await widgets.slider.focus();
  await page.keyboard.press('ArrowRight');

  await expect(widgets.sliderValue).toHaveValue('$76 - $300');
});

test('[SVG-001] renders the circle, rectangle, and triangle', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();

  await expect(page.locator('svg circle')).toBeVisible();
  await expect(page.locator('svg rect')).toBeVisible();
  await expect(page.locator('svg polygon')).toBeVisible();
});

test('[DROPDOWN-001] loads more options on scroll and selects an item', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);
  const dropdown = page.locator('#dropdown');

  await widgets.dropdownInput.click();
  await expect(widgets.dropdownOptions).toHaveCount(100);
  await dropdown.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });
  await expect(widgets.dropdownOptions).toHaveCount(120);
  await dropdown.getByText('Item 120', { exact: true }).click();

  await expect(widgets.dropdownInput).toHaveValue('Item 120');
  await expect(dropdown).toBeHidden();
});

test('[LABEL-001] displays mobile labels and laptop links', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();

  for (const label of ['Samsung', 'Real Me', 'Moto']) {
    await expect(page.locator('#mobiles').getByText(label, { exact: true })).toBeVisible();
  }
  await expect(page.getByRole('link', { name: 'Apple', exact: true })).toHaveAttribute(
    'href',
    'https://www.apple.com/',
  );
});

test('[FORM-002] accepts input in each independent form section', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  for (const sectionNumber of [1, 2, 3]) {
    const field = widgets.sectionInput(sectionNumber);
    const value = `Section ${sectionNumber} test`;
    await field.fill(value);
    await widgets.sectionSubmit(sectionNumber).click();
    await expect(field).toHaveValue(value);
  }
});

test('[FOOTER-001] exposes the observed footer destinations', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  await expect(widgets.footerLinks.getByRole('link', { name: 'Home', exact: true })).toHaveAttribute(
    'href',
    'http://testautomationpractice.blogspot.com/',
  );
  await expect(
    widgets.footerLinks.getByRole('link', { name: 'Hidden Elements & AJAX', exact: true }),
  ).toHaveAttribute('href', 'https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html');
  await expect(widgets.footerLinks.getByRole('link', { name: 'Download Files', exact: true })).toHaveAttribute(
    'href',
    'https://testautomationpractice.blogspot.com/p/download-files_25.html',
  );
});

test('[SHADOW-001] interacts with controls in both shadow roots', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  const widgets = new WidgetsPage(page);

  const textInput = widgets.shadowHost.locator('input[type="text"]');
  const checkbox = widgets.shadowHost.locator('input[type="checkbox"]');
  const fileInput = widgets.shadowHost.locator('input[type="file"]');
  const nestedText = widgets.shadowHost
    .locator('#nested_shadow_host')
    .locator('#nested_shadow_content');

  await textInput.fill('Shadow DOM input');
  await checkbox.check();
  await fileInput.setInputFiles({
    name: 'shadow-test.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('Shadow DOM file input'),
  });

  await expect(textInput).toHaveValue('Shadow DOM input');
  await expect(checkbox).toBeChecked();
  await expect(fileInput).toHaveValue(/shadow-test\.txt$/);
  await expect(nestedText).toHaveText('Laptops');
});
