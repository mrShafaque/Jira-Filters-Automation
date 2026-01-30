# Jira Filters Automation - Playwright + TypeScript

This project contains automated tests for Jira Filters workflow, specifically testing the creation and validation of Open Items and Closed/Done Items filters.

## Overview

The automation framework validates:
- ✅ Filter creation and saving
- ✅ JQL criteria matching expected statuses
- ✅ Issue list containing items with correct statuses only
- ✅ Empty results handling (optional)

## Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Jira Account** with appropriate permissions to create filters
- **Jira API Token** or password for authentication

## Setup Steps

### 1. Install Dependencies

```bash
npm install
```

This will install:
- `@playwright/test` - Playwright testing framework
- `typescript` - TypeScript compiler
- `@types/node` - Node.js type definitions
- `dotenv` - Environment variable loader

### 2. Install Playwright Browsers

```bash
npx playwright install
```

This installs Chromium, Firefox, and WebKit browsers required for testing.

### 3. Configure Environment Variables

Create a `.env` file in the project root (or set environment variables):

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` with your Jira credentials:

```env
JIRA_BASE_URL=https://your-jira-instance.atlassian.net
JIRA_USERNAME=your-email@example.com
JIRA_PASSWORD=your-api-token-or-password
```

**Note:** For Jira Cloud, you'll need to use an [API Token](https://support.atlassian.com/atlassian-account/articles/manage-api-tokens-for-your-atlassian-account/) instead of your password.

### 4. Authentication Options

This project supports two authentication methods:

#### Option A: Traditional Username/Password (or API Token)
```env
JIRA_USERNAME=your-email@example.com
JIRA_PASSWORD=your-api-token-or-password
```

#### Option B: Google SSO Login
```env
GOOGLE_EMAIL=your-email@gmail.com
GOOGLE_PASSWORD=your-google-password-or-app-password
```

**For Google accounts with 2FA enabled**, use a [Google App Password](https://myaccount.google.com/apppasswords):
1. Go to https://myaccount.google.com/apppasswords
2. Generate a new app password for "Mail"
3. Use this 16-character password as `GOOGLE_PASSWORD`

**Tip:** To reduce Google security warnings, you can use Chrome browser instead of Chromium by adding to your `.env`:
```env
USE_CHROME=true
```
(Requires Chrome browser to be installed on your system)

The tests will automatically detect which credentials are available and use the appropriate login method.

### 5. Update Jira Status Names (if needed)

If your Jira instance uses different status names, update the default statuses in:
- `utils/jqlBuilder.ts` - Default status arrays
- `utils/statusValidator.ts` - Status validation arrays

Common status variations:
- Open: "Open", "To Do", "Backlog"
- In Progress: "In Progress", "In Development", "Active"
- Closed: "Done", "Closed", "Resolved", "Completed"

## How to Execute Tests

### Run All Tests

```bash
npm test
```

### Run Tests in Headed Mode (see browser)

```bash
npm run test:headed
```

### Run Tests with UI Mode (interactive)

```bash
npm run test:ui
```

### Run Specific Test Suites

```bash
# Run only Open Items Filter test
npm run test:open-items

# Run only Closed Items Filter test
npm run test:closed-items
```

### Run Tests in Debug Mode

```bash
npm run test:debug
```

### View Test Report

After running tests, view the HTML report:

```bash
npm run report
```

## Project Structure

```
.
├── pages/                    # Page Object Model classes
│   ├── JiraLoginPage.ts     # Login page interactions
│   └── JiraFiltersPage.ts   # Filters page interactions
├── utils/                    # Utility functions
│   ├── jqlBuilder.ts        # JQL query builder
│   └── statusValidator.ts   # Status validation helpers
├── tests/                    # Test files
│   └── jira-filters.spec.ts # Main test suite
├── playwright.config.ts      # Playwright configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Project dependencies
└── README.md                # This file
```

## Test Cases

### 1. Open Items Filter
- Creates a filter for open statuses (Open, To Do, In Progress)
- Validates JQL criteria
- Verifies all returned issues have open statuses
- Confirms filter is saved successfully

### 2. Closed/Done Items Filter
- Creates a filter for closed statuses (Done, Closed, Resolved)
- Validates JQL criteria
- Verifies all returned issues have closed statuses
- Confirms filter is saved successfully

### 3. Empty Results Validation (Optional)
- Tests behavior when filter returns no results
- Validates UI handles empty state correctly

## Assumptions & Limitations

### Assumptions

1. **Jira Instance Type**: Tests are designed for Jira Cloud. For Jira Server/Data Center, some selectors may need adjustment.

2. **Authentication**: 
   - Uses standard Jira Cloud login flow
   - Requires API token for Jira Cloud (password authentication may not work)
   - Assumes user has permissions to create and save filters

3. **Status Names**: 
   - Defaults to common status names: "Open", "To Do", "In Progress", "Done", "Closed", "Resolved"
   - These can be customized in the utility files

4. **UI Elements**: 
   - Selectors are based on standard Jira UI patterns
   - May need adjustment for custom Jira themes or UI modifications

5. **Network**: 
   - Assumes stable network connection
   - Tests include appropriate timeouts for slower connections

### Limitations

1. **Jira UI Variations**: 
   - Different Jira versions may have slightly different UI elements
   - Custom Jira themes or plugins may affect selectors
   - Selectors use flexible matching (text content, partial class names) to handle variations

2. **Dynamic Content**: 
   - Filter names include timestamps to avoid conflicts
   - Tests don't clean up created filters (manual cleanup may be needed)

3. **Status Detection**: 
   - Status validation relies on text matching
   - May need adjustment if status display format differs significantly

4. **Empty Results**: 
   - Empty results test uses a non-existent status name
   - May not work if Jira returns results for invalid statuses

5. **Browser Compatibility**: 
   - Tests run on Chromium, Firefox, and WebKit
   - Some Jira features may behave differently across browsers

6. **Rate Limiting**: 
   - Jira may rate limit API calls
   - Tests include delays to avoid hitting rate limits

## Troubleshooting

### Common Issues

1. **Login Fails**
   - Verify credentials in `.env` file
   - For Jira Cloud, ensure you're using an API token, not password
   - Check if your Jira instance requires SSO (may need different login flow)

2. **Google SSO Security Warning ("This browser or app may not be secure")**
   - Google detects automated browsers and may show a security warning
   - The code automatically handles this by clicking "Advanced" and "Continue" buttons
   - **Solutions:**
     - **Option 1**: Use Chrome browser instead of Chromium by setting `USE_CHROME=true` in `.env`
     - **Option 2**: Run tests in headed mode (`npm run test:headed`) and manually complete the first login
     - **Option 3**: Use a Google App Password (recommended for 2FA accounts)
     - **Option 4**: Allow "Less secure app access" in your Google account settings (if available)
   - If the warning persists, you may need to manually authenticate the first time

3. **Selectors Not Found**
   - Jira UI may have changed or be customized
   - Run tests in headed mode (`npm run test:headed`) to see what's happening
   - Check browser console for errors

4. **Tests Timeout**
   - Increase timeout in `playwright.config.ts`
   - Check network connectivity
   - Verify Jira instance is accessible

5. **Status Validation Fails**
   - Update status names in `utils/statusValidator.ts` to match your Jira instance
   - Check actual status text in browser DevTools

## Customization

### Adjusting Status Names

Edit `utils/jqlBuilder.ts` and `utils/statusValidator.ts` to match your Jira instance's status names.

### Modifying Test Timeouts

Edit `playwright.config.ts` to adjust timeouts:

```typescript
use: {
  actionTimeout: 30000,  // Increase if needed
  navigationTimeout: 30000,
}
```

### Adding More Test Cases

Add new test cases in `tests/jira-filters.spec.ts` following the existing pattern.

## Best Practices

1. **Page Object Model**: All page interactions are abstracted into Page Object classes for maintainability
2. **Utility Functions**: JQL building and status validation are separated into reusable utilities
3. **Flexible Selectors**: Selectors use multiple strategies to handle UI variations
4. **Error Handling**: Tests include proper error handling and timeouts
5. **Clear Assertions**: Each test validates specific requirements clearly

## Author

QA Automation Engineer with 4 years of experience in test automation.

## License

ISC
