# TaskMaster Pro — Student Productivity & Focus Workspace

TaskMaster Pro helps students organise academic and personal work, plan deadlines, focus in structured sessions, and review their progress.

## What is included

- JWT registration/login and user-owned tasks.
- Task creation, editing, completion, soft-delete and Undo.
- Task categories: Study, Assignment, Revision, Reading, Project, Personal, Fitness and Errand.
- Pomodoro focus planner: choose the total session length, focus interval, short break, long break and long-break frequency. The app previews the number of breaks before starting and automatically moves between focus and break phases.
- Pomodoro is offered only for focus-oriented categories, not Fitness, Personal or Errand tasks.
- Calendar, monthly reports, mood-aware suggestions, XP/levels/streaks and Battle Mode.

## Task completion and deletion behaviour

- The **All** filter keeps completed tasks visible at the bottom with a strikethrough. **Active** shows unfinished tasks only; **Done** shows completed tasks.
- Deleting a task is a soft delete (`deleted: true`) so the short Undo action can restore it. Soft-deleted records remain in MongoDB but are excluded from active task lists and report task counts/details.
- XP and streaks already earned are historical achievements. Deleting a completed task does not take those points back; monthly XP/streak metrics therefore retain historical completions even when the task itself is hidden from the report's task list.

## Setup

Requirements: Node.js 20+ and a running local MongoDB Community Server.

### Backend

1. Open a terminal in `server/`.
2. Copy `.env.example` to `.env`.
3. Generate a secret using `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"` and put the result in `JWT_SECRET`.
4. Keep `MONGO_URI=mongodb://127.0.0.1:27017/taskmaster` for a local MongoDB database, or use your own local database name.
5. Run `npm install`, then `npm run dev`.

### Frontend

1. Open a second terminal in `client/vite-project/`.
2. Run `npm install`, then `npm run dev`.
3. Open `http://localhost:5173`. Vite proxies `/api` requests to `http://localhost:5000`.

Never commit `.env` or share JWT secrets. The `.gitignore` excludes environment files and `node_modules`.

## Quick manual QA checklist

1. Register a new account: the greeting should say **Welcome, [name]**.
2. Log out and log in: the greeting should say **Welcome back, [name]**.
3. Create a Study task: it should offer **Focus session**.
4. Create a Fitness or Personal task: it should not offer a focus timer.
5. Edit an older task and assign a category; confirm the Focus session action follows the category.
6. Open a focus session: the setup dialog must appear and the countdown must remain stopped until **Start focus session** is clicked.
7. Preview a 180-minute session with 25-minute focus, 5-minute short breaks, 15-minute long break and a long break after every 4 focus intervals: expect 5 breaks (4 short + 1 long) and 145 focus minutes.
8. Start, pause, resume and end a session; confirm transitions between focus and break phases.
9. Complete a task: it should remain visible in **All** (crossed out), disappear from **Active**, and appear in **Done**.
10. Delete a completed task: it should disappear from the active task/report detail lists, remain in MongoDB as soft-deleted, and previously earned XP/streak history should remain.
11. Check the calendar and monthly report for the correct month and timezone.

## CodeZero assessment evidence

The Frigga Cloud assessment requires 3–5 genuine CodeZero development activities. Record only activities you actually performed. For each, capture:

| Activity | Prompt/task | CodeZero suggestion | What you independently checked | Outcome / files changed |
|---|---|---|---|---|
| 1. Codebase audit | Fill in after running CodeZero | Fill in | Fill in | Fill in |
| 2. Pomodoro planning review | Fill in after running CodeZero | Fill in | Fill in | Fill in |
| 3. Task category API review | Fill in after running CodeZero | Fill in | Fill in | Fill in |
| 4. Test/debug review | Fill in after running CodeZero | Fill in | Fill in | Fill in |
| 5. Refactoring/code review | Fill in after running CodeZero | Fill in | Fill in | Fill in |

Do not describe AI-generated suggestions as verified until you have checked them against the code and tested the result.

---

# Task Master Pro (Student Task Manager)

Full stack task manager: React + Vite + Tailwind (client) and Node.js + Express + MongoDB (server) with JWT login.

## Folders
- `server/`               Express REST API + MongoDB
- `client/vite-project/`  React frontend

## Run on your computer (needs Node.js LTS and MongoDB running locally)

### 1. Server
1. Inside `server`, copy `.env.example` to `.env` (or copy your old `.env` file into this folder).
2. Open a terminal in the `server` folder and run:

       npm install
       npm run dev

   You should see "Connected to MongoDB".

### 2. Client (open a second terminal)
       cd client/vite-project
       npm install
       npm run dev

Open http://localhost:5173

## How things are calculated
- **Monthly report:** task counts and task details include active (not soft-deleted) tasks created or completed in that month. For the current month it also counts every task that is still open, so it matches your task list. Previously earned XP and completed-day streak history are retained even if a task is later soft-deleted.
  The Reports tab lists the active tasks counted. "Streak days" = longest run of consecutive days with a completed task in that month.
- **XP:** +10 per task, +30 for high priority. Un-ticking a task takes the XP back.
- **Streak:** goes up by 1 each day you complete at least one task, and restarts after a missed day.
- **Sorting:** the Tasks tab can sort by newest, oldest, due date, or priority (remembered between visits).
  In the "All" view, finished tasks always sink to the bottom.
- **Delete:** removing a task shows an "Undo" pop-up for a few seconds. Deleting is a soft delete on
  the server, so Undo restores the exact same task (including its XP, if it was completed).
- **Due date labels:** "Due today", "Due tomorrow", or "Overdue by N days" instead of a plain date.
- The browser sends its timezone, so "today" and "this month" match your local time.
- The server will not start without `MONGO_URI` and `JWT_SECRET` in `server/.env`.
- Login and signup are rate-limited (20 failed logins / 50 signups per IP, by default) to slow down
  password guessing and spam signups. Adjust with `AUTH_RATE_LIMIT_MAX` / `SIGNUP_RATE_LIMIT_MAX` if needed.

## API endpoints
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | /api/auth/signup | Register |
| POST | /api/auth/login | Login (returns JWT) |
| GET | /api/auth/me | Current user |
| GET | /api/tasks | List tasks |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Toggle complete |
| PATCH | /api/tasks/:id | Edit title / priority / due date |
| DELETE | /api/tasks/:id | Delete task (soft delete) |
| POST | /api/tasks/:id/restore | Undo a delete |
| GET | /api/tasks/calendar/:year/:month | Tasks for a month |
| POST | /api/reports/generate | Generate monthly report |
| GET | /api/reports/:year/:month | Monthly report (always recalculated) |
| GET | /api/reports/detailed/:year/:month | Detailed report data |
| POST | /api/user/boss-reward | Save Battle Mode boss XP |

## Deploying online

You need three free services: a database (MongoDB Atlas), a backend host (Render), and a frontend
host (Netlify). Do them in this order, since each step needs the address from the one before it.

### 1. Database — MongoDB Atlas
1. Go to mongodb.com/cloud/atlas and create a free account, then create a free (M0) cluster.
2. Under **Database Access**, add a database user with a username and password (save them).
3. Under **Network Access**, click **Add IP Address** → **Allow access from anywhere** (0.0.0.0/0).
   This is fine for a student project; Render's servers don't have a fixed address.
4. Click **Connect** on your cluster → **Drivers** → copy the connection string. It looks like
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/`. Replace `<username>` and
   `<password>` with your real ones, and add a database name before the `?`, e.g.
   `.../student-task-manager?retryWrites=true`.

### 2. Backend — Render
1. Push this project to GitHub first (see below).
2. Go to render.com, sign in with GitHub, click **New → Web Service**, and pick your repository.
3. Set:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Under **Environment**, add:
   - `MONGO_URI` = the connection string from step 1
   - `JWT_SECRET` = any long random text (e.g. generate one at random.org)
5. Click **Create Web Service**. Wait for the deploy to finish, then open the service URL
   (e.g. `https://student-task-manager-api.onrender.com`) — it should show
   `{"status":"Student Task Manager API is running"}`.
6. **Free-tier note:** the server "sleeps" after 15 minutes of no traffic and takes up to ~30
   seconds to wake back up on the next request. The login/signup screen already shows a
   "please wait" message for this.

### 3. Frontend — Netlify
1. Go to app.netlify.com, sign in with GitHub, click **Add new site → Import an existing project**,
   and pick your repository.
2. Set:
   - **Base directory:** `client/vite-project`
   - **Build command:** `npm run build`
   - **Publish directory:** `client/vite-project/dist`
3. Under **Environment variables**, add `VITE_API_URL` = your Render URL from step 2
   (no trailing slash).
4. Click **Deploy**. Netlify gives you a link ending in `.netlify.app` — that's your live site.

### 4. Connect them (recommended)
Go back to Render → your service → **Environment**, and add:
- `CLIENT_URL` = your Netlify URL (e.g. `https://your-site.netlify.app`)

This makes the API only answer requests from your website, which is safer than leaving it open to
any site. After adding it, Render will redeploy automatically.

### Pushing to GitHub
Never upload `.env` files — `.gitignore` already excludes them. From this folder:

    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/<your-username>/<your-repo>.git
    git push -u origin main

## Focus sessions and archived-task reporting

- Focus sessions are planned before the timer starts. The total duration includes focus intervals and breaks. Presets include 60, 90, 120, 180, 240 and 360 minutes; the preview recalculates from the selected duration and break settings.
- Study, Assignment, Revision, Reading and Project tasks support focus sessions. Personal, Fitness and Errand tasks do not show the Pomodoro action.
- Soft-deleted tasks remain in MongoDB to support Undo. Monthly report detail rows show a task if it was created, completed or deleted in that month. Deleted rows are labelled separately and excluded from active task/completion totals. XP and streak history earned before deletion are retained.
