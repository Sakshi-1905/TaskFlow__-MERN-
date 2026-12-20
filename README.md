# TaskFlow – Personal Task Management System

TaskFlow is a MERN task manager for creating, organizing, and tracking personal tasks.

## Features

- Create, view, edit, delete, and complete tasks
- Set task priority and an optional due date
- Search tasks by title and filter by completion status
- View task totals and overall completion progress

## Technology

- **Frontend:** React, Vite, Axios, CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose

## Project structure

```text
TaskFlow/
├── Backend/
│   ├── models/TaskModel.js
│   ├── routes/taskRoutes.js
│   ├── .env.example
│   └── server.js
├── Frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
└── README.md
```

## Requirements

- Node.js and npm
- A MongoDB database (local MongoDB or MongoDB Atlas)

## Run locally

### 1. Configure and start the backend

```sh
cd Backend
npm install
```

Copy `.env.example` to `.env` and set `MONGO_URI` to your own MongoDB connection string. Keep the real connection string private; do not commit `.env`. `PORT` defaults to `5000`, and `FRONTEND_ORIGIN` defaults to `http://localhost:5173`.

```sh
npm run dev
```

The API is served at `http://localhost:5000/api/tasks`.

### 2. Start the frontend

In another terminal:

```sh
cd Frontend
npm install
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`). The frontend uses `http://localhost:5000/api/tasks` by default. To point it elsewhere, set `VITE_API_URL` in a local `Frontend/.env.local` file, for example:

```env
VITE_API_URL=http://localhost:5000/api/tasks
```

## API

All task routes use `/api/tasks`.

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/tasks` | List tasks, newest first |
| `POST` | `/api/tasks` | Create a task |
| `PUT` | `/api/tasks/:id` | Update one or more task fields |
| `DELETE` | `/api/tasks/:id` | Delete a task |

Task fields are `title` (required, up to 120 characters), `description` (up to 1000 characters), `priority` (`Low`, `Medium`, or `High`), `dueDate` (a valid date string or `null`), and `completed` (boolean). `completed` is accepted for updates; new tasks start incomplete.

Example create request:

```json
{
  "title": "Plan the week",
  "description": "Review upcoming tasks",
  "priority": "Medium",
  "dueDate": "2026-12-25"
}
```

Invalid input returns `400`, missing task IDs return `404`, and unexpected server/database failures return `500`.

## Checks

Run the frontend checks from `Frontend/`:

```sh
npm run lint
npm run build
```

There is currently no automated backend test suite. Verify API behavior against a local or dedicated test database before deploying changes.

## Security notes

- Keep MongoDB connection strings in `Backend/.env`; never commit credentials or paste them into documentation.
- `.env*` files are ignored by Git, with `.env.example` explicitly allowed as the safe template.
- CORS allows the configured `FRONTEND_ORIGIN` values (comma-separated); set this to the deployed frontend origin in production.
- The task API has no authentication or per-user authorization. Do not expose it publicly until access controls and production transport/security settings are configured.

## Application Architecture

TaskFlow follows a three-tier MERN architecture:

1. **Frontend (React):** Provides the user interface for managing tasks.
2. **Backend (Node.js and Express.js):** Handles API requests, validation and application logic.
3. **Database (MongoDB):** Stores task information using Mongoose.

### Application Workflow

React Frontend → Axios API Requests → Express Backend → Mongoose → MongoDB

## Screenshots and Demonstration

The application screenshots are available in the `screenshots/` folder of this repository.

View screenshots: [TaskFlow Screenshots](screenshots/)

## AI Development Experience – CodeZero

I used the CodeZero VS Code extension during the development and improvement of TaskFlow.

### Development Activities

**1. Code Review and Bug Detection**
- Used CodeZero to review frontend and backend code.
- Identified potential coding issues and missing validations.
- Independently checked the relevant application code.

**2. Backend API Review**
- Used CodeZero to review CRUD API routes and error handling.
- Checked API functionality and responses.

**3. Frontend Code Optimization**
- Used CodeZero to review React components, state management and form validation.
- Verified the existing user interface and task management features.

**4. Database and Security Review**
- Used CodeZero to review MongoDB schema and database connection handling.
- Checked environment variable protection and Git exclusions.

**5. Testing and Documentation**
- Used CodeZero to review application workflows and project documentation.
- Independently ran the application and checked its main task management features.

### Outcome

CodeZero helped with code understanding, code review, debugging suggestions and documentation. I independently verified the application by running the frontend and backend and checking its main functionality.
