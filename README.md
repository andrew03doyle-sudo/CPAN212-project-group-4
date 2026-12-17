# WatchList

WatchList helps people keep track of the TV shows they are watching, their current season and episode, whether they have finished a show, and their ratings. Search uses TVmaze.

<!-- Add the three screenshots captured from the deployed Vercel site here before submitting M6. -->

## Live application

- **Web app:** https://cpan212-group4-watchlist.vercel.app
- **API:** https://cpan212-project-group-4.onrender.com
- **Video walkthrough:** [Add the unlisted YouTube URL]

Before submission, enable Vercel Authentication with Standard Protection so preview and deployment-specific URLs require sign-in while the production domain stays public. Use the production URL above for the public demo.

## Team

| Member | Project work |
| --- | --- |
| Andrew Doyle | Express API, database connection and persistence, deployment configuration for the API, and sample account/data setup. |
| Arman Dhillon | Watchlist pages and CRUD flow, validation, filtering, sorting and pagination, authentication and ownership checks, duplicate prevention, watchlist statistics and progress bars, and live functionality checks. |
| Nathaniel Pauls | Shared WatchList context, search and saved-show pages, authentication UI, responsive UI polish, Vercel web deployment, and project documentation. |

## Features

- Create an account, sign in, and sign out.
- Search TV shows through the Express API and TVmaze.
- Add shows to a watchlist, track season and episode progress, mark shows watched, and record a rating.
- View, edit, and delete watchlist entries.
- Filter, sort, and paginate the watchlist.
- Save search results in a temporary in-app list until the page is reloaded.
- View watchlist statistics and progress bars for watched and unwatched shows.
- Prevent duplicate shows from being added to a user's watchlist.

## Technology

- Next.js 16 and React 19 web app (`web`)
- Express 5 API (`api`)
- Node.js 24
- MongoDB Atlas with Mongoose
- TVmaze public API
- Vercel for the web app and Render for the API

## Run locally

Use Node.js 24. Open two PowerShell terminals from the repository root.

### 1. Start the API

```powershell
cd api
npm install
Copy-Item .env.example .env
```

Edit `api/.env` and set `MONGODB_URI` to your local MongoDB or Atlas connection string and `SESSION_SECRET` to a long, private value. Keep this file out of Git. Then start the API:

```powershell
npm run dev
```

The API uses port `4000` by default.

### 2. Start the web app

In a second terminal:

```powershell
cd web
npm install
Copy-Item .env.example .env.local
```

Set `API_URL=http://localhost:4000` in `web/.env.local`, then run:

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| App | Variable | Purpose |
| --- | --- | --- |
| API | `PORT` | API listening port; defaults to `4000`. |
| API | `MONGODB_URI` | MongoDB connection string. |
| API | `SESSION_SECRET` | Private secret used to sign sessions. |
| API | `TVMAZE_TIMEOUT_MS` | TVmaze request timeout in milliseconds. |
| API | `CACHE_TTL_MS` | Search cache lifetime in milliseconds. |
| Web | `API_URL` | Base URL for the API and the `/api` rewrite. |

Set production variables in the hosting providers, not in source files. In Vercel, set `API_URL` to the deployed Render service URL. In Render, set the API variables from `api/.env.example` using the Atlas connection string and a new private session secret.

## Sample data and demo account

- **Seed command:** `npm run seed` from the `api` directory.
- **Demo email:** demo@watchlist.example
- **Demo password:** WatchListDemo2026!

To load the sample data, run the following commands from the repository root:

```powershell
cd api
npm run seed
```

The seed script creates a demo account with sample watchlist entries for Breaking Bad, The Office, and Stranger Things.

Do not reuse a personal password. The demo credentials are intended for testing this project only.

## Screenshots

Add three screenshots of the deployed site below, saved under `docs/screenshots/`:

1. Home/search page: `docs/screenshots/home.png`
2. Populated watchlist: `docs/screenshots/watchlist.png`
3. Add/edit or show details page: `docs/screenshots/show-details.png`

## Beyond the checklist

Arman Dhillon added a watchlist statistics section that displays the total number of shows, watched shows, and unwatched shows. Green and blue progress bars visually represent the user's watching progress. The statistics update when users add, delete, or change the watched status of a show.

## Known behavior

- The free Render API service may take up to about two minutes to wake after a period of inactivity.
- The web app depends on the API being available and on `API_URL` being set in Vercel.
- Search results come from TVmaze. TVmaze data is subject to its [API terms and attribution requirements](https://www.tvmaze.com/api).

## AI use

ChatGPT assisted with drafting the responsive shared stylesheet and this M6 README outline. ChatGPT also assisted with code development, debugging, watchlist functionality improvements, statistics, and deployment guidance. The project team is responsible for reviewing the changes, confirming the documented behavior, and capturing the final deployed screenshots.

## M5: Authentication and Security
- added user registration, ability to login/logout
- hashed passwords using bcrypt
- the user sessions are stored in MongoDB
- Users need to be logged in to create, delete, or edit their own records
- helmet and rate limiting added
- Tested authentication and authorization using curl

### Setup
- Add MONGODB_URI and SESSION_SECRET to the .env file before starting the API
- testing instructions in api/README.md
