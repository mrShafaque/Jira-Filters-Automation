import { Page, Locator } from '@playwright/test';

/**
 * Page Object Model for Jira Login Page
 */
export class JiraLoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly continueButton: Locator;
  readonly googleSSOButton: Locator;
  readonly googleEmailInput: Locator;
  readonly googlePasswordInput: Locator;
  readonly googleNextButton: Locator;
  readonly googleSecurityWarningContinue: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('button[type="submit"]').filter({ hasText: /log in|sign in/i });
    this.continueButton = page.locator('button[type="submit"]').filter({ hasText: /continue/i });
    
    // Google SSO selectors
    this.googleSSOButton = page.locator('button').filter({ hasText: /continue with google|sign in with google|google/i });
    this.googleEmailInput = page.locator('input[type="email"]');
    this.googlePasswordInput = page.locator('input[type="password"]');
    this.googleNextButton = page.locator('button').filter({ hasText: /next/i });
    // Google security warning page selector
    this.googleSecurityWarningContinue = page.locator('button').filter({ hasText: /continue|advanced|try again/i });
  }

  /**
   * Navigate to Jira login page
   */
  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  /**
   * Login to Jira using Google SSO
   * @param googleEmail - Google account email
   * @param googlePassword - Google account password
   */
  async loginWithGoogle(googleEmail: string, googlePassword: string): Promise<void> {
    await this.goto();
    
    // Wait for login page to load
    await this.page.waitForLoadState('networkidle');
    
    // Click on Google SSO button
    await this.googleSSOButton.waitFor({ timeout: 10000 });
    await this.googleSSOButton.click();
    
    // Wait for Google OAuth page to load
    await this.page.waitForURL(/.*accounts\.google\.com.*/, { timeout: 15000 });
    await this.page.waitForLoadState('networkidle');
    
    // Enter Google email
    await this.googleEmailInput.waitFor({ timeout: 10000 });
    await this.googleEmailInput.fill(googleEmail);
    
    // Click Next button
    await this.googleNextButton.first().click();
    await this.page.waitForTimeout(1000); // Wait for password field to appear
    
    // Enter Google password
    await this.googlePasswordInput.waitFor({ timeout: 10000 });
    await this.googlePasswordInput.fill(googlePassword);
    
    // Click Next/Sign in button
    await this.googleNextButton.first().click();
    
    // Wait for redirect back to Jira
    await this.page.waitForURL(/.*\/secure\/.*/, { timeout: 30000 });
  }

  /**
   * Login to Jira using username/password
   * @param username - Jira username/email
   * @param password - Jira password or API token
   */
  async login(username: string, password: string): Promise<void> {
    await this.goto();
    
    // Enter username
    await this.usernameInput.fill(username);
    await this.continueButton.click().catch(() => {
      // Continue button might not be present in all Jira instances
    });
    
    // Enter password
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    
    // Wait for navigation to complete
    await this.page.waitForURL(/.*\/secure\/.*/, { timeout: 30000 });
  }
}
