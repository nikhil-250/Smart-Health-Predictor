# Fix "Firebase is not configured" (Sign up / Login error)

You see this because the app is still using **placeholder** values instead of your real Firebase config. Follow these steps once.

## Step 1: Get your Firebase config

1. Open **[Firebase Console](https://console.firebase.google.com)** and sign in.
2. Select your project (or create one: **Add project** → name it → continue).
3. In the left sidebar, click the **gear icon** → **Project settings**.
4. Scroll to **"Your apps"**. If you don’t have a web app yet:
   - Click **</>** (Web), set a nickname (e.g. "Smart Health"), **Register app**.
5. You’ll see a code block like this. Copy the values from it:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",           // ← copy this
  authDomain: "xxx.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123:web:abc..."
};
```

## Step 2: Enable Authentication

1. In Firebase Console left sidebar: **Build** → **Authentication**.
2. Click **Get started**.
3. Open the **Sign-in method** tab.
4. Enable **Email/Password** (turn on the first switch, Save).
5. (Optional) Enable **Google** if you want “Sign in with Google”.

## Step 3: Create Firestore (for saving data)

1. **Build** → **Firestore Database** → **Create database**.
2. Choose **Start in test mode** (for development), pick a location, **Enable**.

## Step 4: Paste config into the app

1. Open **`src/environments/environment.ts`** in your project.
2. Replace the **entire** `firebase: { ... }` block with your real values. Example:

```ts
export const environment = {
  production: false,
  firebase: {
    apiKey: 'AIzaSyC...',                    // paste your apiKey (keep the quotes)
    authDomain: 'myapp-12345.firebaseapp.com',
    projectId: 'myapp-12345',
    storageBucket: 'myapp-12345.appspot.com',
    messagingSenderId: '987654321',
    appId: '1:987654321:web:abcdef',
  },
  adminEmails: ['shreshth@yourdomain.com'] as string[],
};
```

3. **Save the file.**  
4. If the dev server is running, it will reload. Try **Sign up** again.

---

**Important:**  
- Use the **exact** values from your Firebase project (no spaces, no typos).  
- Do **not** commit real API keys to a **public** repo. For production (e.g. Vercel), use environment variables and keep keys private.

After this, sign up and login should work.
