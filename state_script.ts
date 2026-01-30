import { request } from '@playwright/test';
import fs from 'fs';

(async () => {
  const apiContext = await request.newContext({
    baseURL: 'https://shafaque2026.atlassian.net/jira/software/projects/SCRUM/boards/1', // 🔁 change
    extraHTTPHeaders: {
      'Content-Type': 'application/json'
    }
  });

  // 1️⃣ Call login API
  const response = await apiContext.post('/api/login', {
    data: {
      username: 'shafa.career@gmail.com',
      password: 'consistency'
    }
  });

  if (!response.ok()) {
    throw new Error(`Login failed: ${response.status()}`);
  }

  // 2️⃣ (Optional) extract token if needed
  const body = await response.json();
  console.log('Login response:', body);

  // 3️⃣ Save storage state
  const state = await apiContext.storageState();
  fs.writeFileSync('storageState.json', JSON.stringify(state, null, 2));

  console.log('✅ storageState.json created using API login');

  await apiContext.dispose();
})();
