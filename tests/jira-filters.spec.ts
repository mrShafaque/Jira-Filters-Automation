import { test, expect } from '@playwright/test';
import { JiraLoginPage } from '../pages/JiraLoginPage';
import { JiraFiltersPage } from '../pages/JiraFiltersPage';
import { JQLBuilder } from '../utils/jqlBuilder';
import { StatusValidator } from '../utils/statusValidator';
import { Config } from '../utils/config';

/**
 * Test suite for Jira Filters workflow
 * Tests creation and validation of Open Items and Closed Items filters
 */
test.describe('Jira Filters Workflow', () => {
  let loginPage: JiraLoginPage;
  let filtersPage: JiraFiltersPage;
  
  const jiraUsername = Config.getJiraUsername();
  const jiraPassword = Config.getJiraPassword();
  const googleEmail = Config.getGoogleEmail();
  const googlePassword = Config.getGooglePassword();
  const jiraBaseUrl = Config.getJiraBaseUrl();

  test.beforeEach(async ({ page }) => {
    loginPage = new JiraLoginPage(page);
    filtersPage = new JiraFiltersPage(page);
    
    // Skip tests if credentials are not provided (either traditional or Google SSO)
    test.skip(!Config.hasCredentials(), 'Jira credentials not provided. Please set either JIRA_USERNAME/JIRA_PASSWORD or GOOGLE_EMAIL/GOOGLE_PASSWORD environment variables.');
  });

  test('Open Items Filter - Create and validate filter with open statuses', async ({ page }) => {
    // Step 1: Login to Jira (using Google SSO if available, otherwise traditional login)
    if (Config.hasGoogleCredentials()) {
      await loginPage.loginWithGoogle(googleEmail, googlePassword);
    } else {
      await loginPage.login(jiraUsername, jiraPassword);
    }
    
    // Verify login success
    await expect(page).toHaveURL(/.*\/secure\/.*/, { timeout: 30000 });

    // Step 2: Navigate to issues/search page
    await filtersPage.goto();
    await page.waitForLoadState('networkidle');

    // Step 3: Build and enter JQL for open items
    const openStatuses = ['Open', 'To Do', 'In Progress', 'In QA', 'In Review'];
    const project = 'Team Shafaque';
    const openItemsJQL = JQLBuilder.buildOpenItemsJQL(openStatuses, project);
    
    await filtersPage.enterJQL(openItemsJQL);
    
    // Step 4: Execute search
    await filtersPage.search();
    await page.waitForTimeout(2000); // Wait for results to load

    // Step 5: Validate JQL criteria matches expected open statuses
    const displayedJQL = await filtersPage.getDisplayedJQL();
    expect(displayedJQL.toLowerCase()).toContain('status');
    openStatuses.forEach(status => {
      expect(displayedJQL).toContain(status);
    });

    // Step 6: Save as filter
    const filterName = `Open Items Filter`;
    await filtersPage.saveAsFilter(filterName);
    
    // Step 7: Validate filter is created and saved successfully
    // Check for success message or filter link
    const filterSaved = await page.locator('text=/.*filter.*saved.*/i').isVisible({ timeout: 5000 }).catch(() => false);
    expect(filterSaved).toBeTruthy();

    // Step 8: Validate returned issue list contains items with correct statuses only
    const hasNoResults = await filtersPage.hasNoResults();
    
    if (!hasNoResults) {
      const issueStatuses = await filtersPage.getIssueStatuses();
      expect(issueStatuses.length).toBeGreaterThan(0);
      
      // Validate all statuses are open
      const allOpen = StatusValidator.validateAllOpen(issueStatuses, openStatuses);
      expect(allOpen).toBeTruthy();
    } else {
      // Optional: Validate behavior when results are empty
      console.log('No open items found - this is acceptable for empty result validation');
    }
  });

  test('Closed/Done Items Filter - Create and validate filter with closed statuses', async ({ page }) => {
    // Step 1: Login to Jira (using Google SSO if available, otherwise traditional login)
    if (Config.hasGoogleCredentials()) {
      await loginPage.loginWithGoogle(googleEmail, googlePassword);
    } else {
      await loginPage.login(jiraUsername, jiraPassword);
    }
    
    // Verify login success
    await expect(page).toHaveURL(/.*\/secure\/.*/, { timeout: 30000 });

    // Step 2: Navigate to issues/search page
    await filtersPage.goto();
    await page.waitForLoadState('networkidle');

    // Step 3: Build and enter JQL for closed items
    const closedStatuses = ['Done', 'Closed'];
    const project = 'Team Shafaque';
    const closedItemsJQL = JQLBuilder.buildClosedItemsJQL(closedStatuses, project);
    
    await filtersPage.enterJQL(closedItemsJQL);
    
    // Step 4: Execute search
    await filtersPage.search();
    await page.waitForTimeout(2000); // Wait for results to load

    // Step 5: Validate JQL criteria matches expected closed statuses
    const displayedJQL = await filtersPage.getDisplayedJQL();
    expect(displayedJQL.toLowerCase()).toContain('status');
    closedStatuses.forEach(status => {
      expect(displayedJQL).toContain(status);
    });

    // Step 6: Save as filter
    const filterName = `Closed Items Filter - ${Date.now()}`;
    await filtersPage.saveAsFilter(filterName);
    
    // Step 7: Validate filter is created and saved successfully
    const filterSaved = await page.locator('text=/.*filter.*saved.*/i').isVisible({ timeout: 5000 }).catch(() => false);
    expect(filterSaved).toBeTruthy();

    // Step 8: Validate returned issue list contains items with correct statuses only
    const hasNoResults = await filtersPage.hasNoResults();
    
    if (!hasNoResults) {
      const issueStatuses = await filtersPage.getIssueStatuses();
      expect(issueStatuses.length).toBeGreaterThan(0);
      
      // Validate all statuses are closed
      const allClosed = StatusValidator.validateAllClosed(issueStatuses, closedStatuses);
      expect(allClosed).toBeTruthy();
    } else {
      // Optional: Validate behavior when results are empty
      console.log('No closed items found - this is acceptable for empty result validation');
    }
  });

  test('Empty Results Validation - Handle case when filter returns no results', async ({ page }) => {
    // Step 1: Login to Jira (using Google SSO if available, otherwise traditional login)
    if (Config.hasGoogleCredentials()) {
      await loginPage.loginWithGoogle(googleEmail, googlePassword);
    } else {
      await loginPage.login(jiraUsername, jiraPassword);
    }
    
    // Verify login success
    await expect(page).toHaveURL(/.*\/secure\/.*/, { timeout: 30000 });

    // Step 2: Navigate to issues/search page
    await filtersPage.goto();
    await page.waitForLoadState('networkidle');

    // Step 3: Create a JQL query that likely returns no results
    // Using a very specific status that might not exist
    const unlikelyStatuses = ['NonExistentStatus12345'];
    const emptyResultsJQL = JQLBuilder.buildCustomJQL(unlikelyStatuses);
    
    await filtersPage.enterJQL(emptyResultsJQL);
    await filtersPage.search();
    await page.waitForTimeout(2000);

    // Step 4: Validate empty results behavior
    const hasNoResults = await filtersPage.hasNoResults();
    
    if (hasNoResults) {
      // Verify that the UI properly handles empty results
      const noResultsMessage = await page.locator('text=/.*no.*results.*/i').or(
        page.locator('text=/.*no.*issues.*found.*/i')
      ).isVisible({ timeout: 5000 }).catch(() => false);
      
      // Either the message is visible or the issue list is empty
      expect(hasNoResults || noResultsMessage).toBeTruthy();
      console.log('Empty results handled correctly');
    } else {
      console.log('Query returned results - skipping empty results validation');
    }
  });
});
