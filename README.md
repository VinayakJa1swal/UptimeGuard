# UptimeGuard

Website uptime monitoring built with Next.js, MongoDB and Tailwind CSS.

## Run locally

1. `npm install`
2. Create `.env.local`:

       MONGODB_URI=mongodb://localhost:27017
       JWT_SECRET=replace-with-a-long-random-string

   Leave the database name and trailing slash off `MONGODB_URI`; the app appends `/uptime`.
3. `npm run dev`, then open http://localhost:3000

## Credits

Based on [uptime-monitoring-service](https://github.com/kshitizrohilla/uptime-monitoring-service) by kshitizrohilla. This version renames the project and restyles the frontend.
