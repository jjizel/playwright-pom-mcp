import { type Locator, type Page } from '@playwright/test';

export class WidgetsPage {
  readonly page: Page;
  readonly primaryNavigation: Locator;
  readonly tabsSearch: Locator;
  readonly dynamicButton: Locator;
  readonly simpleAlertButton: Locator;
  readonly confirmationButton: Locator;
  readonly promptButton: Locator;
  readonly newTabButton: Locator;
  readonly popupButton: Locator;
  readonly alertResult: Locator;
  readonly hoverButton: Locator;
  readonly hoverMenu: Locator;
  readonly sourceText: Locator;
  readonly copiedText: Locator;
  readonly dragSource: Locator;
  readonly dropTarget: Locator;
  readonly slider: Locator;
  readonly sliderValue: Locator;
  readonly dropdownInput: Locator;
  readonly dropdownOptions: Locator;
  readonly footerLinks: Locator;
  readonly shadowHost: Locator;

  constructor(page: Page) {
    this.page = page;
    this.primaryNavigation = page.locator('.tabs-inner');
    this.tabsSearch = page.locator('#Wikipedia1_wikipedia-search-input');
    this.dynamicButton = page.locator('button.start, button.stop');
    this.simpleAlertButton = page.getByRole('button', { name: 'Simple Alert', exact: true });
    this.confirmationButton = page.getByRole('button', { name: 'Confirmation Alert', exact: true });
    this.promptButton = page.getByRole('button', { name: 'Prompt Alert', exact: true });
    this.newTabButton = page.getByRole('button', { name: 'New Tab', exact: true });
    this.popupButton = page.getByRole('button', { name: 'Popup Windows', exact: true });
    this.alertResult = page.locator('#demo');
    this.hoverButton = page.getByRole('button', { name: 'Point Me', exact: true });
    this.hoverMenu = page.locator('.dropdown-content');
    this.sourceText = page.locator('#field1');
    this.copiedText = page.locator('#field2');
    this.dragSource = page.locator('#draggable');
    this.dropTarget = page.locator('#droppable');
    this.slider = page.locator('#slider-range .ui-slider-handle').first();
    this.sliderValue = page.locator('#amount');
    this.dropdownInput = page.getByPlaceholder('Select an item');
    this.dropdownOptions = page.locator('#dropdown .option');
    this.footerLinks = page
      .getByRole('heading', { name: 'Footer Links', exact: true })
      .locator('xpath=following-sibling::div[1]');
    this.shadowHost = page.locator('#shadow_host');
  }

  sectionInput(sectionNumber: number): Locator {
    return this.page.locator(`#section${sectionNumber} input`);
  }

  sectionSubmit(sectionNumber: number): Locator {
    return this.page.locator(`#btn${sectionNumber}`);
  }
}
