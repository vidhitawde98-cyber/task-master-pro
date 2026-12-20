# Task Master Pro

I built Task Master Pro as a student productivity app that brings task planning, focus sessions and progress tracking into one place. It is a full-stack project: the interface is built with React, and the API stores user accounts, tasks and reports in MongoDB.

## What it does

- Create an account and sign in with password hashing and JWT authentication.
- Create, edit, complete, restore and soft-delete tasks.
- Organise tasks by category, priority and due date; search and sort the task list.
- Filter tasks into All, Active and Done views.
- Plan Pomodoro focus sessions with configurable focus and break intervals.
- View a calendar and monthly productivity reports.
- Track XP, levels and daily completion streaks.
- Use Battle Mode to turn completed tasks into progress against productivity bosses.
- Get mood-aware task suggestions.

## Tech stack

| Part | Technologies |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, Lucide React, Recharts |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Testing | Node.js test runner, ESLint |

## Project structure

```text
Task-Master-Pro/
├── client/
│   └── vite-project/
│       ├── src/
│       │   ├── utils/
│       │   ├── App.jsx
│       │   ├── App.css
│       │   └── index.css
│       ├── tests/
│       ├── package.json
│       └── vite.config.js
├── server/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

## Run locally

### Requirements

- Node.js 20.19.0 or later
- MongoDB Community Server running locally

### 1. Start the backend

Open a terminal in `server/` and install the dependencies:

```bash
npm install
```

Copy `.env.example` to `.env` and set your local MongoDB connection string and a strong, private JWT secret:

```env
MONGO_URI=mongodb://127.0.0.1:27017/taskmaster
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
```

Start the API:

```bash
npm run dev
```

The API runs on `http://localhost:5000` by default. Opening that address should return a small API status message.

### 2. Start the frontend

Open a second terminal in `client/vite-project/`:

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. Vite proxies `/api` requests to the local backend.

## Useful scripts

Run these from the relevant folder:

| Folder | Command | Purpose |
|---|---|---|
| `server/` | `npm run dev` | Start the API with Nodemon |
| `server/` | `npm start` | Start the API |
| `client/vite-project/` | `npm run dev` | Start the Vite development server |
| `client/vite-project/` | `npm run build` | Create a production build locally |
| `client/vite-project/` | `npm run lint` | Run ESLint |
| `client/vite-project/` | `npm test` | Run the project tests |

## Main API routes

All routes except signup and login require a valid bearer token unless otherwise stated.

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/login` | Sign in and receive a JWT |
| GET | `/api/auth/me` | Get the signed-in user's profile |
| GET | `/api/tasks` | List the user's tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Toggle task completion |
| PATCH | `/api/tasks/:id` | Edit task details |
| DELETE | `/api/tasks/:id` | Soft-delete a task |
| POST | `/api/tasks/:id/restore` | Restore a soft-deleted task |
| GET | `/api/tasks/calendar/:year/:month` | Get tasks for a month |
| GET | `/api/reports/:year/:month` | Get a monthly report |
| GET | `/api/reports/detailed/:year/:month` | Get detailed monthly report data |
| POST | `/api/user/battle/start` | Start or resume the next unclaimed boss |
| POST | `/api/user/battle/task` | Apply server-validated damage from a newly completed task |

## A few implementation details

- Passwords are hashed with bcryptjs; plain-text passwords are not stored.
- JWTs are signed by the backend and checked by authentication middleware.
- Task queries are scoped to the authenticated user's ID.
- Deleting a task is a soft delete so it can be restored; archived tasks are excluded from the normal task list.
- Completing a task awards XP based on its priority. Un-completing it refunds the recorded task XP.
- Battle Mode progress and boss HP are stored on the server. Only tasks completed by the signed-in user after starting a battle can deal damage, and each task can be used once. Boss rewards are granted by the server and each boss can be defeated only once per account.
- The browser sends its timezone offset so calendar and report dates can match the user's local timezone.

## Security and configuration

- Keep `.env` private. Never commit database credentials, JWT secrets or API keys.
- Use a long, randomly generated `JWT_SECRET` and do not reuse it across projects.
- Set `CLIENT_URL` to the exact frontend origin when running outside local development. Multiple allowed origins can be comma-separated.
- The API applies rate limits to signup and login routes and limits JSON request size.
- Review dependency advisories with `npm audit` in `server/` and `client/vite-project/` after installing dependencies.

## Current scope

This repository is intended to be reviewed and run locally. It does not include a hosted demo or live deployment configuration.
