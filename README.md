# REELMovies — Full-Stack MERN Movie Application

A full-stack **MERN** (MongoDB, Express.js, React, Node.js) web application built for the **Web Applications Programming and Engineering** course (Milestone 1 & Milestone 2).

## Summary
REELMovies lets anyone browse, search, and sort a curated collection of movies stored in MongoDB. Registered users can sign in with secure cookie-based sessions, add new movies, and edit or delete only the movies they own (enforced both on the server and in the React UI).

## Deployed URLs
- **Frontend (Render Static Site):** https://reelmovies-milestone-1.onrender.com
- **Backend API (Render Web Service):** https://reelmovies-api.onrender.com

## Technologies Used
- **Frontend:** React (Vite), React Router DOM, Tailwind CSS + responsive CSS `@media` queries, Fetch API
- **Backend:** Node.js, Express.js, Mongoose, `express-session`, `connect-mongo`, `bcryptjs`, `cors`, `dotenv`
- **Database:** MongoDB Atlas
- **Hosting:** Render.com

## Key Features
- Browse movies fetched live from the Express/MongoDB API
- Combined text search (`filter`) and sorting (`year` newest / `rating` highest) with a **Reset** button
- Explicit loading, error, success, and empty-state feedback
- User registration, login, logout, and persistent session cookies (`httpOnly`)
- Full CRUD for movies (`GET`, `POST`, `PUT`, `DELETE`)
- Server-side ownership authorization (`owner` field referencing `User`; non-owners receive `403 Forbidden`)
- Responsive desktop and mobile layout without horizontal overflow

## Environment Variables
### Backend (`server/.env`)
- `PORT` — Server port (default `5000`)
- `MONGO_URI` — MongoDB Atlas connection string
- `SESSION_SECRET` — Secret key used to sign session cookies
- `CLIENT_URL` — Allowed frontend origin for CORS (e.g., `http://localhost:5173` locally or `https://reelmovies-milestone-1.onrender.com` on Render)
- `NODE_ENV` — Set to `production` when deployed on Render

### Frontend (`client/.env` or Render Static Site Environment)
- `VITE_API_URL` — Base URL of the Express API (defaults to `http://localhost:5000` locally; set to `https://reelmovies-api.onrender.com` on Render)

## Local Setup Instructions
1. Clone the repository:
   ```bash
   git clone https://github.com/AhmadelFalco/REELmovies-Milestone-1.git
   cd REELmovies-Milestone-1
   ```
2. Install and start the **backend**:
   ```bash
   cd server
   npm install
   # Create server/.env using the variable names listed above
   node seed.js   # Seeds the 10 initial movies once
   node index.js
   ```
3. In a second terminal, install and start the **frontend**:
   ```bash
   cd client
   npm install
   npm run dev
   ```
4. Open the local URL shown by Vite (usually `http://localhost:5173`).

## Team Contributions
- **Ahmad Emad Hussein Abdallah (2433053):** Backend setup (`server/index.js`), MongoDB Atlas connection, Mongoose schemas (`User.js`, `Movie.js`), authentication routes (`routes/auth.js`), movie CRUD routes with server-side ownership checks (`routes/movies.js`), Render production configuration, frontend API helper (`api.js`), session wiring in `App.jsx`, full CRUD/filter/reset UI in `Discover.jsx` and `MovieCard.jsx`, and responsive CSS `@media` queries in `index.css`.
- **Mohammad Abdallah Fakhri Samhan (2433192):** Initial frontend pages/UI components from Milestone 1, `server/middleware/auth.js` (`requireAuth`), route mounting and `server/seed.js`, `User.js` schema `timestamps` fix, and connecting `Navbar.jsx`, `Login.jsx`, and `Register.jsx` to the authentication API.
