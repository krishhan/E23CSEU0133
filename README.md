# Campus Notifications Microservice

A production-ready Campus Notifications Microservice built with Next.js 14 and Material UI. This system fetches notifications, logs all actions via a centralized middleware, and dynamically determines the most important unread notifications using a robust Min-Heap based priority engine.

## Tech Stack
- **Frontend**: Next.js (App Router), React, TypeScript
- **Styling**: Material UI (MUI), Emotion
- **Data Fetching**: Axios
- **State Management**: React Context API
- **Date Handling**: date-fns

## Key Features
1. **Dashboard**: Summary cards displaying total, unread, and priority action counts.
2. **All Notifications Page**: A complete paginated list of all notifications with type filtering.
3. **Priority Inbox**: Dynamically maintains the Top N (configurable) notifications using an efficient Priority Queue.
4. **Centralized Logging Middleware**: A reusable logger utility sending logs to an external service.
5. **Responsive Design**: Built entirely with Material UI ensuring mobile and desktop compatibility without utilizing Tailwind or Shadcn.

## Getting Started

### Prerequisites
- Node.js >= 18
- npm or yarn

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production
To build the application for production:
```bash
npm run build
npm run start
```

## Environment Variables
Create a `.env.local` file at the root of the project to define local environment variables (if any are introduced later). Currently, the API endpoints are hardcoded per the evaluation requirements.

```env
NEXT_PUBLIC_LOG_API=http://4.224.186.213/evaluation-service/logs
NEXT_PUBLIC_NOTIFICATION_API=http://4.224.186.213/evaluation-service/notifications
```

## Logging Strategy
All critical actions, state changes, API calls, and component renders are logged strictly via the `Log(stack, level, package, message)` middleware to ensure comprehensive tracking across the frontend application.
