import { Page, Locator } from '@playwright/test';

/**
 * Page Object Model for Jira Filters Page
 */
export class JiraFiltersPage {
  readonly page: Page;
  readonly searchForIssuesLink: Locator;
  readonly advancedSearchLink: Locator;
  readonly jqlEditor: Locator;
  readonly searchButton: Locator;
  readonly saveAsFilterButton: Locator;
  readonly filterNameInput: Locator;
  readonly saveFilterButton: Locator;
  readonly filterSavedMessage: Locator;
  readonly issueList: Locator;
  readonly issueStatusBadges: Locator;
  readonly noResultsMessage: Locator;
  readonly filterDetailsLink: Locator;
  readonly jqlQueryDisplay: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchForIssuesLink = page.locator('a[href*="IssueNavigator"]').or(page.locator('text=/.*search.*issues.*/i'));
    this.advancedSearchLink = page.locator('a[href*="advanced"]').or(page.locator('text=/.*advanced.*/i'));
    this.jqlEditor = page.locator('textarea[name="jql"]').or(page.locator('#advanced-search'));
    this.searchButton = page.locator('button').filter({ hasText: /search|submit/i });
    this.saveAsFilterButton = page.locator('button').filter({ hasText: /save.*filter/i });
    this.filterNameInput = page.locator('input[name="name"]').or(page.locator('input[placeholder*="filter"]'));
    this.saveFilterButton = page.locator('button').filter({ hasText: /save|submit/i }).last();
    this.filterSavedMessage = page.locator('text=/.*filter.*saved.*/i');
    this.issueList = page.locator('table[class*="issue"]').or(page.locator('[data-testid*="issue"]'));
    this.issueStatusBadges = page.locator('[class*="status"]').or(page.locator('[data-testid*="status"]'));
    this.noResultsMessage = page.locator('text=/.*no.*results.*/i').or(page.locator('text=/.*no.*issues.*found.*/i'));
    this.filterDetailsLink = page.locator('a[href*="filter"]').first();
    this.jqlQueryDisplay = page.locator('[class*="jql"]').or(page.locator('code')).first();
  }

  /**
   * Navigate to Jira search/filters page
   */
  async goto(): Promise<void> {
    await this.page.goto('/issues');
  }

  /**
   * Open advanced search/JQL editor
   */
  async openAdvancedSearch(): Promise<void> {
    // Try clicking advanced search link if present
    const advancedLink = this.page.locator('a[href*="advanced"]').or(this.page.locator('text=/.*advanced.*/i'));
    if (await advancedLink.isVisible({ timeout: 2000 }).catch(() => false)) {
      await advancedLink.click();
    }
    
    // Wait for JQL editor to be visible
    await this.jqlEditor.waitFor({ state: 'visible', timeout: 10000 });
  }

  /**
   * Enter JQL query
   * @param jql - JQL query string
   */
  async enterJQL(jql: string): Promise<void> {
    await this.openAdvancedSearch();
    await this.jqlEditor.clear();
    await this.jqlEditor.fill(jql);
  }

  /**
   * Execute search with current JQL
   */
  async search(): Promise<void> {
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Save current search as a filter
   * @param filterName - Name for the filter
   */
  async saveAsFilter(filterName: string): Promise<void> {
    // Click "Save as" or "Save filter" button
    const saveButton = this.page.locator('button').filter({ hasText: /save.*as|save.*filter/i }).first();
    await saveButton.click({ timeout: 5000 });
    
    // Enter filter name
    await this.filterNameInput.fill(filterName);
    
    // Click save
    await this.saveFilterButton.click();
    
    // Wait for confirmation
    await this.page.waitForTimeout(2000);
  }

  /**
   * Get all issue statuses from the results
   * @returns Array of status text values
   */
  async getIssueStatuses(): Promise<string[]> {
    const statusElements = this.page.locator('[data-testid*="issue.fields.status.common.ui.status-lozenge"]');
    const count = await statusElements.count();
    const statuses: string[] = [];
    
    for (let i = 0; i < count; i++) {
      const statusText = await statusElements.nth(i).textContent();
      if (statusText) {
        statuses.push(statusText.trim());
      }
    }
    
    return statuses;
  }

  /**
   * Check if search results are empty
   * @returns true if no results found
   */
  async hasNoResults(): Promise<boolean> {
    const noResults = await this.noResultsMessage.isVisible({ timeout: 2000 }).catch(() => false);
    const issueCount = await this.issueList.count();
    return noResults || issueCount === 0;
  }

  /**
   * Get the displayed JQL query from filter details
   * @returns JQL query string
   */
  async getDisplayedJQL(): Promise<string> {
    const jqlText = await this.jqlQueryDisplay.textContent();
    return jqlText?.trim() || '';
  }

  /**
   * Navigate to saved filter
   * @param filterName - Name of the filter to navigate to
   */
  async navigateToFilter(filterName: string): Promise<void> {
    // Navigate to filters page
    await this.page.goto('/secure/ManageFilters.jspa');
    
    // Click on the filter by name
    const filterLink = this.page.locator(`a:has-text("${filterName}")`);
    await filterLink.click();
    
    await this.page.waitForLoadState('networkidle');
  }
}
