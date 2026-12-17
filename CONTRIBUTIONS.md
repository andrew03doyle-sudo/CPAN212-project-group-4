# Contributions

## M1

- Andrew Doyle - Completed parts 3, 5, and 8, and shared part 4.
- Arman Dhillon - Completed parts 1, 2, and 6, and shared part 4.

## M2

Andrew Doyle:

-Set up the Express server and Node.js 24 configuration.
-Created the Shows resource with all five CRUD operations.
-Added Shows routes, controllers, and validation.
-Connected the TVmaze API.
-Added caching, timeout handling, and external API error responses.
-Tested the Shows endpoints and TVmaze integration using curl.
-Updated the API README with setup instructions and curl tests.

Arman Dhillon

-Created the Watchlist resource with all five CRUD operations.
-Added Watchlist routes and controllers.
-Added Watchlist validation and error responses.
-Implemented HTTP status codes for Watchlist operations.
-Performed initial testing of the Watchlist endpoints.

Nathaniel Pauls:

- Added custom not-found middleware to return a consistent JSON 404 response.
- Connected the not-found middleware in the Express server.
- Improved Watchlist request validation for invalid request bodies.
- Tested error responses for unknown routes and invalid Watchlist requests.

## M3
Nathaniel Pauls:

- Created the shared React Watchlist Context for saved shows.
- Added the saved-shows page and save-show buttons.
- Created the TVmaze search page, which fetches data through the Express API.
- Updated the root README and contributions documentation for M3.

Arman Dhillon:

- Created the four watchlist pages: Watchlist, Add Show, Show Details, and Edit Show.
- Added navigation links between the pages.
- Created Add Show and Edit Show forms with input validation.
-  Added loading, empty, and error messages.

Andrew Doyle: 

- Set up the Next.js frontend project.
- Connected the frontend to the Express API.
- Configured API rewrites for frontend and backend communication.
- Worked on API integration and routing.

## M4
Nathaniel Pauls:

- Added dropdown menus and page navigation buttons.
- Connected the page controls to the updated api.
- Updated url query parameters.
- Created the seed script and updated documents.

Arman Dhillon:

- Updated the add show and edit show forms to display validation errors.
- Tested http 400 and 404 error responses.
- Implemented filtering, sorting, and pagination in the watchlist api.
- Added a sorting allowlist and maximum page limit.

Andrew Doyle:

- Set up the mongodb connection using mongoose.
- Created the show and watchlist models.
- Replaced in-memory data with mongodb storage.
- Added relationships between models using references and pop.

## M5

Nathaniel Pauls:

- Added shared responsive styling for a consistent look across the web app, including mobile layouts, clearer forms and cards, visible keyboard focus, and reduced-motion support.
- Updated the primary navigation markup to work cleanly with the shared design.
- Prepared the root README with the M6 project overview, team and technology details, local setup steps, environment variable reference, known behavior, and AI-use disclosure.
- Vercel production URL, deployed screenshots, demo account details, and the unlisted video link will be added after the group deployment and account setup are complete.
- completed parts 6 and 10 for M5.

Arman Dhillon: 

- Added authentication middleware for API routes.
- Added checks for ownership for shows and watchlist entries.
- Updated database models in order to support record ownership.
- Added Helmet and rate limiting.
- Updated .gitignore for sensitive files to be protected.
- Tested protected routes and ownership restrictions using curl.
- Updated the main README and API README with M5 security features and testing results.
- completed parts 4,5,7,8,9 for M5.

Andrew Doyle: 
- added user registration, ability to login/logout.
- hashed passwords using bcrypt.
- user sessions are stored in MongoDB.
- created user model.
- implemented session-based authentication.
- completed parts 1,2,3 for M5.


## M6

Andrew Doyle:

- Deployed the Express API to Render.
- Set up MongoDB Atlas and connected it to the live API.
- Added the environment variables needed for deployment.
- Updated the Node.js version and proxy settings for Render.
- Created a test account with a sample show and watchlist item.
- Tested the live API using curl to make sure registration, sessions, and watchlist worked.
- Completed parts 1, 2, 5 and 8 for M6.

Nathaniel Pauls:

- Created the frontend registration and login pages with API error messages.
- Added an authentication-aware header showing the signed-in user.
- Added a logout button.
- Added authentication guards that redirect signed-out users from create and edit pages to the login page.
- Added M5 authentication curl tests using cookie jars.
- Documented the 401 and 403 authentication tests.
- Updated the README with the new authentication environment variables.
- Completed parts 3, 6, 11 (first bullet), 8 for M6.

Arman Dhillon:

- Improved the watchlist create, edit, and delete functionality.
- Added a check to prevent duplicate shows from being added to a user's watchlist.
- Updated the watchlist to only display shows belonging to the signed-in user.
- Improved filtering, sorting, and pagination for personal watchlists.
- Added show posters to the watchlist pages.
- Added a statistics section displaying total, watched, and unwatched shows.
- Created progress bars to visually display watched and unwatched percentages.
- Prepared an individual code walkthrough for part 10.
- Completed 4, 11 (second bullet), 11 (third bullet), 8, and 10 for M6.



  

