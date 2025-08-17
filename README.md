# Auth Starter — Protected Routes (React + Vite)

A small React app that demonstrates **client-side authentication** and **protected routes**.  
Login stores a token + username in `localStorage`, a route guard protects private pages, and a header shows auth state.

## Features
- Login (any username/password ≥ 4 chars)
- ProtectedRoute: blocks `/profile` when not authenticated
- Header with Login/Logout and username greeting
- Centered Login card, clean layout
- Persistent auth via `localStorage`

## Tech
React 18 • Vite • React Router • JavaScript (.jsx) • vanilla CSS

## Run locally
```bash
npm install
npm run dev
# open the printed URL (e.g., http://localhost:5173)
