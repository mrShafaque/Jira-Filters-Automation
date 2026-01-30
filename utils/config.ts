import * as dotenv from 'dotenv';
import * as path from 'path';

// Load environment variables from .env file
try {
  dotenv.config({ path: path.resolve(__dirname, '../.env') });
} catch (error) {
  // .env file is optional, continue without it
  console.warn('Note: .env file not found. Using environment variables or defaults.');
}

/**
 * Configuration utility for test environment
 */
export class Config {
  /**
   * Get Jira base URL from environment or default
   */
  static getJiraBaseUrl(): string {
    return process.env.JIRA_BASE_URL || 'https://shafaque2026.atlassian.net';
  }

  /**
   * Get Jira username from environment
   */
  static getJiraUsername(): string {
    return process.env.JIRA_USERNAME || '';
  }

  /**
   * Get Jira password/API token from environment
   */
  static getJiraPassword(): string {
    return process.env.JIRA_PASSWORD || '';
  }

  /**
   *  Get Google email for SSO login
   */
  static getGoogleEmail(): string {
    return process.env.GOOGLE_EMAIL || '';
  }

  /**
   * Get Google password for SSO login
   */
  static getGooglePassword(): string {
    return process.env.GOOGLE_PASSWORD || '';
  }

  /**
   * Check if credentials are configured
   */
  static hasCredentials(): boolean {
    const hasTraditionalCredentials = !!(this.getJiraUsername() && this.getJiraPassword());
    const hasGoogleCredentials = !!(this.getGoogleEmail() && this.getGooglePassword());
    return hasTraditionalCredentials || hasGoogleCredentials;
  }

  /**
   * Check if Google SSO credentials are configured
   */
  static hasGoogleCredentials(): boolean {
    return !!(this.getGoogleEmail() && this.getGooglePassword());
  }
}
