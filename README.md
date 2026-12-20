# Task Master Pro

Task Master Pro is a full-stack student productivity application designed to help users organise daily tasks, manage focus sessions and track their productivity.

Built using the MERN stack (MongoDB, Express.js, React.js and Node.js), the application combines task management with productivity features such as Pomodoro sessions, progress tracking, XP, levels and daily streaks.

## Features

- **User Authentication:** User registration and login using password hashing and JWT authentication.
- **Task Management:** Create, edit, complete, restore and soft-delete tasks.
- **Task Organisation:** Organise tasks by category, priority and due date.
- **Search and Filters:** Search, sort and filter tasks into All, Active and Done views.
- **Pomodoro Timer:** Manage focus sessions with configurable focus and break intervals.
- **Calendar:** View tasks according to their scheduled dates.
- **Productivity Reports:** View monthly productivity reports and completion statistics.
- **XP and Levels:** Earn experience points by completing tasks.
- **Daily Streaks:** Track consecutive days of task completion.
- **Battle Mode:** Convert completed tasks into progress against productivity bosses.
- **Mood-aware Suggestions:** Get task suggestions based on the selected mood.

## Technologies Used

| Component | Technologies |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS |
| UI and Charts | Lucide React, Recharts |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Testing and Code Quality | Node.js test runner, ESLint |
| Development Tools | Visual Studio Code, Code0 |

## Application Architecture

The application follows a client-server architecture. The React frontend communicates with the Express backend through HTTP requests. The backend handles authentication, request validation and application logic, while MongoDB stores user and productivity data.

```text
                 User
                  |
                  v
           React Frontend
             (Vite)
                  |
          HTTP API Requests
          JWT Authentication
                  |
                  v
           Express.js API
             (Node.js)
                  |
        Authentication and
            Validation
                  |
                  v
              Mongoose
                  |
                  v
              MongoDB
```

- **Frontend:** Handles the user interface, task interactions, Pomodoro timer, calendar and productivity dashboards.
- **Backend:** Provides REST API endpoints, handles authentication, validates requests and processes task and productivity-related operations.
- **Database:** MongoDB stores user accounts, tasks and productivity-related information. Mongoose is used for database models and queries.

## Project Structure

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
├── screenshots/
│   ├── register.png
│   ├── login.png
│   ├── dashboard1.png
│   ├── add_task.png
│   ├── task_list.png
│   ├── edit_task.png
│   ├── focus_session.png
│   ├── pomodoro.png
│   ├── battle_mode.png
│   ├── report.png
│   └── report2.png
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js 20.19.0 or later
- MongoDB Community Server
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/vidhitawde98-cyber/task-master-pro.git
cd task-master-pro
```

### 2. Configure and start the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Configure the environment variables:

```env
MONGO_URI=mongodb://127.0.0.1:27017/taskmaster
JWT_SECRET=your_private_random_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The API runs on `http://localhost:5000` by default.

### 3. Start the frontend

Open a second terminal:

```bash
cd client/vite-project
npm install
npm run dev
```

Open the application at:

`http://localhost:5173`

The Vite development server proxies API requests to the backend.

## Useful Commands

| Directory | Command | Purpose |
|---|---|---|
| `server/` | `npm run dev` | Start backend in development mode |
| `server/` | `npm start` | Start backend |
| `client/vite-project/` | `npm run dev` | Start frontend |
| `client/vite-project/` | `npm run build` | Build frontend |
| `client/vite-project/` | `npm run lint` | Run ESLint |
| `client/vite-project/` | `npm test` | Run frontend tests |

## Main API Endpoints

All routes except signup and login require a valid bearer token unless otherwise stated.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Get the current user's profile |
| GET | `/api/tasks` | Retrieve user tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Toggle task completion |
| PATCH | `/api/tasks/:id` | Update task details |
| DELETE | `/api/tasks/:id` | Soft-delete a task |
| POST | `/api/tasks/:id/restore` | Restore a deleted task |
| GET | `/api/tasks/calendar/:year/:month` | Retrieve calendar tasks |
| GET | `/api/reports/:year/:month` | Retrieve monthly reports |
| GET | `/api/reports/detailed/:year/:month` | Retrieve detailed reports |
| POST | `/api/user/battle/start` | Start or resume a battle |
| POST | `/api/user/battle/task` | Apply validated task damage in Battle Mode |

## Testing and Debugging

The following application workflows were manually tested during development:

| Test Area | Verification |
|---|---|
| Registration | Creating a new user account |
| Login | Logging in with valid credentials |
| User Data Separation | Verifying that separate accounts display their own data |
| Task Management | Creating, editing and completing tasks |
| Task Deletion | Soft-deleting and restoring tasks |
| XP and Streaks | Checking productivity progress updates |
| Pomodoro | Checking focus session functionality |
| Reports | Checking monthly productivity statistics |
| Database | Checking stored task records and deleted-task behaviour |

The project also includes a Node.js test runner and ESLint scripts for testing and code quality checks.

## Security and Configuration

- Passwords are hashed using bcryptjs.
- JWT authentication protects private API routes.
- Task queries are scoped to the authenticated user's ID.
- Environment variables are used for private configuration.
- Database credentials and JWT secrets must not be committed to GitHub.
- Signup and login routes have rate limiting.
- JSON request size is limited.
- Dependency advisories can be reviewed using `npm audit`.

## Screenshots

### Login and Registration

![Register](screenshots/register.png)

![Login](screenshots/login.png)

### Dashboard and Task Management

![Task Master Pro Dashboard](screenshots/dashboard1.png)

![Add Task](screenshots/add_task.png)

![Task List](screenshots/task_list.png)

![Edit Task](screenshots/edit_task.png)

![Focus Session Settings](screenshots/focus_session.png)

### Pomodoro Timer

![Pomodoro Timer](screenshots/pomodoro.png)

### Battle Mode

![Battle Mode](screenshots/battle_mode.png)

### Calendar and Reports

![Productivity Reports](screenshots/report.png)

![Detailed Productivity Reports](screenshots/report2.png)

## Sample Report

A sample monthly report generated by Task Master Pro is available below.

[View October 2025 Sample Report (PDF)](sample-report/Task_Report_Vidhi_Tawde_October_2025.html.pdf)

## AI Development Experience – Code0

The Code0 VS Code extension was used during development to understand the existing application, review implementation details and assist with debugging.

### Code0 Development Activities

**1. Understanding the Login API**

- Used Code0 to explain the `/api/auth/login` route in `server/server.js`.
- Reviewed how the client sends email and password to the backend.
- Independently checked the user lookup and password comparison logic.
- **Outcome:** Improved understanding of the login request and authentication flow.

**2. Understanding Password Hashing**

- Used Code0 to understand the use of `bcrypt.hash` during registration.
- Reviewed the salt-round parameter and how password hashes are stored.
- Independently checked the signup implementation.
- **Outcome:** Improved understanding of password storage and verification.

**3. Understanding JWT Authentication**

- Used Code0 to understand how JWT tokens are generated and verified.
- Reviewed the `authenticateToken` middleware and protected API routes.
- Independently checked how the authorization header is processed.
- **Outcome:** Improved understanding of how authenticated requests are protected.

## Known Limitations and Future Improvements

- The application currently runs locally and does not have a hosted live demo.
- MongoDB must be available for the backend to work.
- Local environment configuration is required before running the application.
- Additional automated test coverage and production deployment are possible future improvements.

## Getting Started

Launch the application locally by following the Installation and Setup instructions.

New users can register through the application to create their own account and start using Task Master Pro.

## Project Status

Task Master Pro is available as a public GitHub repository for source-code review and local execution.

**GitHub Repository:**  
https://github.com/vidhitawde98-cyber/task-master-pro

**Live Demo:** Not deployed.
