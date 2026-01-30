/**
 * Utility class for building JQL queries
 */
export class JQLBuilder {
  /**
   * Build JQL query for open statuses
   * @param openStatuses - Array of open status names (e.g., ['Open', 'To Do', 'In Progress'])
   * @returns JQL query string
   */
  static buildOpenItemsJQL(openStatuses: string[] = ['Open', 'To Do', 'In Progress'], project: string = 'Team Shafaque'): string {
    const statusClause = openStatuses.map(status => `"${status}"`).join(', ');
    return `status IN (${statusClause}) AND project = "${project}"`;


  }

  /**
   * Build JQL query for closed/done statuses
   * @param closedStatuses - Array of closed status names (e.g., ['Done', 'Closed', 'Resolved'])
   * @returns JQL query string
   */
  static buildClosedItemsJQL(closedStatuses: string[] = ['Done', 'Closed', 'Resolved'], project: string = 'Team Shafaque'): string {
    const statusClause = closedStatuses.map(status => `"${status}"`).join(', ');
    return `status IN (${statusClause}) AND project = "${project}"`;
  }

  /**
   * Build JQL query with custom statuses
   * @param statuses - Array of status names
   * @param orderBy - Order by field (default: 'updated DESC')
   * @returns JQL query string
   */
  static buildCustomJQL(statuses: string[], orderBy: string = 'updated DESC'): string {
    const statusClause = statuses.map(status => `"${status}"`).join(', ');
    return `status IN (${statusClause}) ORDER BY ${orderBy}`;
  }
}
