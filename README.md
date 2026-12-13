# UptimeGuard

A website uptime monitoring app with response-time charts and incident tracking.

## Features

- Sign up and log in
- Add and delete website monitors
- View status, response times and incident history
- Dark dashboard for desktop and mobile

## Tech stack

Next.js, React, MongoDB, Chart.js and Tailwind CSS.

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local`:

   ```
   MONGODB_URI=mongodb://localhost:27017
   JWT_SECRET=your-long-random-string
   ```

3. Start the app:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000

## Scheduled checks

There is no built-in scheduler. To run due checks, send a `POST` request to `/api/monitors/check` every minute.
