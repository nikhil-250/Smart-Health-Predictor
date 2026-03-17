# Smart Health Predictor

A production-style **Angular 17** application for health risk prediction. Users enter symptoms and vitals and receive possible disease risk insights with visual indicators.

## Tech stack

- **Angular 17** (standalone components)
- **Angular Material** (teal/healthcare theme)
- **TailwindCSS** + **Bootstrap 5**
- **Firebase** (Authentication + Firestore)
- **Chart.js** (risk distribution on dashboard)
- Responsive layout (mobile + desktop)

## Features

- **Auth:** Login, Sign up, Forgot password, optional Google sign-in
- **Landing:** Hero, features, how it works, CTA
- **Dashboard:** Welcome, risk chart, recent health checks, quick actions
- **Prediction:** Form with basic info, vitals (dropdowns with normal ranges), multi-select symptoms
- **Rule-based engine:** Demo rules (e.g. sugar > 140 → Diabetes risk; chest pain + high BP → Heart disease risk)
- **Result page:** Disease probability, risk level (green/yellow/red), image, description, prevention tips, recommended doctor
- **Health history:** List of past predictions with links to result
- **Firestore:** `users` and `healthReports` collections; reports stored with userId, symptoms, vitals, prediction, createdAt
- **Admin:** Users listed in `environment.adminEmails` (e.g. Shreshth) get an **Admin** link and can view **all users' health reports and history** on the `/admin` page (for Vercel deployment and support)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Firebase

1. Create a project at [Firebase Console](https://console.firebase.google.com).
2. Enable **Authentication** (Email/Password and optionally Google).
3. Create a **Firestore** database.
4. Copy your Firebase config into:
   - `src/environments/environment.ts` (development)
   - `src/environments/environment.prod.ts` (production)

Replace **all** placeholders with values from **Firebase Console → Project settings → Your apps**. If you see **"auth/api-key-not-valid"** when signing in, the config is still using placeholders.

```ts
firebase: {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT.appspot.com',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
},
// Admin: who can see all users' data (e.g. for Vercel deployment)
adminEmails: ['your-admin@email.com'],
```

### 3. Firestore index (required for history/dashboard queries)

The app queries `healthReports` by `userId` and `createdAt`. Create the composite index:

**Option A – Firebase CLI**

```bash
firebase deploy --only firestore:indexes
```

(Ensure `firestore.indexes.json` in the project root is the one shown above.)

**Option B – Manual**

In Firestore → Indexes, add a composite index:

- Collection: `healthReports`
- Fields: `userId` (Ascending), `createdAt` (Descending)

### 4. Run the app

```bash
npm start
```

Open [http://localhost:4200](http://localhost:4200).

## Project structure

```
src/
├── app/
│   ├── core/           # Auth, guards, services, models
│   ├── features/       # auth, landing, dashboard, predict, result, history
│   ├── shared/         # layout (main-layout with navbar)
│   ├── app.config.ts   # Router, Firebase (Auth + Firestore), animations
│   └── app.routes.ts   # Lazy-loaded routes, authGuard for dashboard/predict/result/history
├── environments/       # environment.ts, environment.prod.ts
├── styles.scss         # Tailwind, Bootstrap, theme, global styles
└── theme.scss         # Angular Material teal theme
```

## Routes

| Path              | Guard   | Description        |
|-------------------|--------|--------------------|
| `/`               | —       | Landing            |
| `/login`          | —       | Login              |
| `/signup`         | —       | Sign up            |
| `/forgot-password`| —       | Forgot password    |
| `/dashboard`      | authGuard | Dashboard       |
| `/predict`       | authGuard | Prediction form  |
| `/result/:id`    | authGuard | Result view      |
| `/history`       | authGuard | Health history   |
| `/admin`         | authGuard + adminGuard | All users' reports (admin only) |

## Disclaimer

This app is for **educational and demo** purposes. Predictions are rule-based and **not** a substitute for professional medical advice. Always consult a healthcare provider for diagnosis and treatment.

## Build

```bash
npm run build
```

Production build uses `environment.prod.ts` (configure your production Firebase config there).
