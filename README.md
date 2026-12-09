# CPAN212-project-group-4
WatchList - CPAN212 Group Project
# show WatchList

Group: 4

## Members
-Andrew Doyle
-Arman Dhillon 
-Nathaniel Pauls

## M3: Run the Full Application

This project has an Express API in `api` and a Next.js frontend in `web`.

### Start the API

Open a terminal in the project root:

```powershell
cd api
npm install
Copy-Item .env.example .env
npm.cmd run dev
```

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

