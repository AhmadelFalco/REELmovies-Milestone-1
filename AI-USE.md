# AI-USE Declaration

## Tools Used
- Google Antigravity / Gemini
- DeepSeek

## Purpose of AI Usage
Generative AI was used as a step-by-step development assistant for:
- **Concept Explanation:** Explaining Node.js vs npm, Express middleware, Mongoose schemas, `ObjectId` references (`owner`), `.populate()`, CORS with credentials, `express-session` HTTP cookies, and Render proxy configuration (`trust proxy`).
- **Backend Implementation Support:** Structuring the Express API (`server/`), Mongoose models, session storage (`connect-mongo`), `bcryptjs` password hashing, authentication routes, and CRUD routes with server-side ownership checks.
- **Frontend Integration:** Wiring React components (`App.jsx`, `Navbar.jsx`, `Login.jsx`, `Register.jsx`, `Discover.jsx`, `MovieCard.jsx`) to the Express API via `fetch` with `credentials: 'include'`, adding loading/error/success/empty states, reset controls, and CSS `@media` responsive breakpoints.
- **Debugging & Deployment:** Fixing the `User` schema `timestamps` placement, configuring Render environment variables, and updating documentation.

## Affected Files / Features
- **Milestone 1:** `client/src/App.jsx`, `client/src/components/MovieCard.jsx`, `client/src/components/Discover.jsx`, `client/src/components/About.jsx`, `client/src/components/Login.jsx`, `client/src/components/Register.jsx`, `README.md`, `AI-USE.md`
- **Milestone 2:** `server/index.js`, `server/models/User.js`, `server/models/Movie.js`, `server/middleware/auth.js`, `server/routes/auth.js`, `server/routes/movies.js`, `server/seed.js`, `client/src/api.js`, `client/src/App.jsx`, `client/src/components/Navbar.jsx`, `client/src/components/Login.jsx`, `client/src/components/Register.jsx`, `client/src/components/Discover.jsx`, `client/src/components/MovieCard.jsx`, `client/src/index.css`, `README.md`, `AI-USE.md`, `submission-links.txt`

*Note: All AI-assisted code and suggestions were reviewed, tested, and understood by the team. No secrets or credentials were committed to the repository.*
