# Quick Setup Guide

## 1. Install Dependencies
```bash
npm install
npx playwright install
```

## 2. Configure Environment
Create a `.env` file:
```env
JIRA_BASE_URL=https://your-jira-instance.atlassian.net
JIRA_USERNAME=your-email@example.com
JIRA_PASSWORD=your-api-token
```

## 3. Run Tests
```bash
npm test
```

## 4. View Results
```bash
npm run report
```

For detailed information, see [README.md](./README.md)
