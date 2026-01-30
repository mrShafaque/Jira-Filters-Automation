/**
 * Test helper utilities
 */
export class TestHelpers {
  /**
   * Generate a unique filter name with timestamp
   * @param prefix - Prefix for the filter name
   * @returns Unique filter name
   */
  static generateFilterName(prefix: string = 'Test Filter'): string {
    return `${prefix} - ${Date.now()}`;
  }

  /**
   * Wait for element with retry logic
   * @param page - Playwright page object
   * @param selector - Element selector
   * @param timeout - Maximum wait time in ms
   * @returns Promise that resolves when element is visible
   */
  static async waitForElementWithRetry(
    page: any,
    selector: string,
    timeout: number = 10000
  ): Promise<boolean> {
    const maxRetries = 3;
    for (let i = 0; i < maxRetries; i++) {
      try {
        await page.waitForSelector(selector, { timeout: timeout / maxRetries });
        return true;
      } catch (e) {
        if (i === maxRetries - 1) throw e;
        await page.waitForTimeout(1000);
      }
    }
    return false;
  }

  /**
   * Normalize status text for comparison
   * @param status - Status text to normalize
   * @returns Normalized status text
   */
  static normalizeStatus(status: string): string {
    return status.trim().toLowerCase();
  }

  /**
   * Extract status from various Jira UI formats
   * @param statusElement - Status element text or HTML
   * @returns Clean status text
   */
  static extractStatusText(statusElement: string): string {
    // Remove HTML tags if present
    let clean = statusElement.replace(/<[^>]*>/g, '');
    // Remove extra whitespace
    clean = clean.trim();
    // Remove common prefixes/suffixes
    clean = clean.replace(/^status:\s*/i, '').replace(/\s*status$/i, '');
    return clean;
  }
}
