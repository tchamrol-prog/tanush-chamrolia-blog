# Byte Notes – Student Tech Blog

A React blog app with login/logout managed by `useContext`, a custom landing page, and comments that only logged-in users can post.

**Live demo:** _add your Netlify link here_

## Demo accounts
| Username | Password |
|----------|----------|
| demo     | demo123  |
| tanush   | react123 |

## Features
- **Landing page** (`src/pages/Home.jsx`): hero, welcome message, "Explore Blog" / "Login" buttons, feature cards, latest posts. Responsive.
- **Login** (`src/pages/Login.jsx`): form with validation (required fields, minimum lengths, wrong credentials) that redirects to the protected Dashboard after login.
- **Auth with useContext** (`src/context/AuthContext.jsx`): `AuthProvider` stores the user, `login()`, and `logout()`. Saved to localStorage so login persists on refresh.
- **Navbar** (`src/components/Navbar.jsx`): shows **Login** when logged out and **Hi, username + Logout** when logged in.
- **Protected route** (`src/components/ProtectedRoute.jsx`): `/dashboard` redirects to `/login` if not logged in.
- **Comments** (`src/components/CommentSection.jsx`): only shown to logged-in users. Logged-out users see a "log in to comment" message. The author name comes from the logged-in user's username automatically.

## Tech
React 19, Vite, React Router, Tailwind CSS v4. Deployed on Netlify (`public/_redirects` makes page refreshes work with React Router).

## Run locally
```bash
npm install
npm run dev
```
