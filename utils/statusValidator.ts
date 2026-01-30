/**
 * Utility class for validating issue statuses
 */
export class StatusValidator {
  /**
   * Default open statuses
   */
  static readonly OPEN_STATUSES = ['Open', 'To Do', 'In Progress', 'In QA', 'In Review'];

  /**
   * Default closed statuses
   */
  static readonly CLOSED_STATUSES = ['Done', 'Closed'];

  /**
   * Check if a status is considered open
   * @param status - Status name to check
   * @param openStatuses - Custom list of open statuses (optional)
   * @returns true if status is open
   */
  static isOpenStatus(status: string, openStatuses: string[] = this.OPEN_STATUSES): boolean {
    return openStatuses.some(openStatus => 
      status.toLowerCase().includes(openStatus.toLowerCase()) ||
      openStatus.toLowerCase().includes(status.toLowerCase())
    );
  }

  /**
   * Check if a status is considered closed
   * @param status - Status name to check
   * @param closedStatuses - Custom list of closed statuses (optional)
   * @returns true if status is closed
   */
  static isClosedStatus(status: string, closedStatuses: string[] = this.CLOSED_STATUSES): boolean {
    return closedStatuses.some(closedStatus => 
      status.toLowerCase().includes(closedStatus.toLowerCase()) ||
      closedStatus.toLowerCase().includes(status.toLowerCase())
    );
  }

  /**
   * Validate that all statuses in the list are open
   * @param statuses - Array of status names
   * @param openStatuses - Custom list of open statuses (optional)
   * @returns true if all statuses are open
   */
  static validateAllOpen(statuses: string[], openStatuses: string[] = this.OPEN_STATUSES): boolean {
    if (statuses.length === 0) return false;
    return statuses.every(status => this.isOpenStatus(status, openStatuses));
  }

  /**
   * Validate that all statuses in the list are closed
   * @param statuses - Array of status names
   * @param closedStatuses - Custom list of closed statuses (optional)
   * @returns true if all statuses are closed
   */
  static validateAllClosed(statuses: string[], closedStatuses: string[] = this.CLOSED_STATUSES): boolean {
    if (statuses.length === 0) return false;
    return statuses.every(status => this.isClosedStatus(status, closedStatuses));
  }
}
