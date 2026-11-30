# Tanush Chamrolia – Portfolio & Blog

My personal website with a blog. Built with React, React Router and Tailwind CSS. Login and logout are managed with `useContext`, and only logged-in users can comment on blog posts.

**Live site:** _add your Netlify link here_

## Demo accounts
| Username | Password |
|----------|----------|
| demo     | demo123  |
| tanush   | react123 |

## Pages
- **Home** (`/`): landing page with a welcome message, photo, quick facts, "Explore Blog" and "Login" buttons, and the latest posts
- **Professional / Academic / Personal / Contact**: my experience, projects, skills, interests and contact info
- **Blog** (`/blog`, `/blog/:id`): posts with category filters, search, and comments
- **Login** (`/login`) and **Dashboard** (`/dashboard`, protected)

## Assignment features
- **useContext auth** (`src/context/AuthContext.jsx`): `AuthProvider` stores the user, `login()`, and `logout()`. Saved to localStorage so login persists on refresh. Logout clears it.
- **Login form with validation** (`src/pages/Login.jsx`): required fields, minimum lengths, wrong-password error. Redirects to the protected Dashboard, or back to the post you were reading.
- **Protected route** (`src/components/ProtectedRoute.jsx`): `/dashboard` redirects to `/login` when logged out.
- **Navbar** (`src/components/Navbar.jsx`): shows **Login** when logged out and **Hi, username + Logout** when logged in.
- **Comment box** (`src/components/CommentSection.jsx`): only visible to logged-in users. Logged-out users see a "log in to comment" message. The comment author is filled in automatically from the logged-in username.
- **Responsive design**: Tailwind breakpoints, mobile menu. Uses the same theme as my portfolio.

## Editing content
- Blog posts: `src/data/posts.js`
- About-me content: `src/data/profile.js`

## Run locally
```bash
npm install
npm run dev
```

Deployed on Netlify (`netlify.toml` and `public/_redirects` handle the build and page refreshes).
