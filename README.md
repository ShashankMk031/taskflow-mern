# TaskFlow – Personal Task Manager

TaskFlow is a personal task management application for people whose to-dos are scattered across notes, chats, and memory. It brings everything into one personal workspace where you can capture tasks, prioritise them, track their status, set due dates, and review progress on a dashboard until they are completed. It is a full-stack MERN application (MongoDB, Express, React, Node.js) with a React single-page frontend, an Express REST API, and data persisted in MongoDB Atlas.

## Features and Functionality

- **Task CRUD** — Create, read, update, and delete tasks. Editing happens in a modal form; deleting asks for confirmation first, and a task's status can also be changed inline from a dropdown on its card.
- **Priorities** — Every task has a priority (`Low`, `Medium`, `High`; default `Medium`) shown as a colour-coded badge.
- **Statuses** — Every task moves through `Pending`, `In Progress`, and `Completed` (default `Pending`), tracked in the sidebar counts and shown as badges.
- **Due Dates** — An optional due date can be set with a date input in the create/edit form, stored as a date, and displayed on each task card ("No due date" when unset).
- **Search** — Search tasks by title (case-insensitive, matched on the client after fetching, and supported server-side as a `?search=` filter on the title).
- **Filters** — Filter the task list by status and priority, with a "Clear filters" action when any filter is active. The sidebar also acts as a status filter (Dashboard / All Tasks / Pending / In Progress / Completed).
- **Dashboard Statistics** — Summary cards for Total, Pending, In Progress, and Completed tasks, a completion progress bar with percentage, and a recent-tasks list — computed on the client from the fetched tasks.
- **Responsive UI** — Fixed sidebar navigation on desktop; on mobile/tablet it becomes a slide-over drawer with a backdrop, plus a mobile top bar.

## Technologies Used

Verified against the `package.json` files in this repository:

- **Frontend (`client/`)** — React `^19.3.1` and `react-dom` `^19.3.1`; Vite `^8.4.0` with `@vitejs/plugin-react` `^6.3.0`; Oxlint `^1.94.0` for linting; plain CSS (no CSS framework).
- **Backend (`server/`)** — Node.js with Express `^5.3.0`; Mongoose `^9.13.4`; `cors` `^2.8.6`; `dotenv` `^18.0.10`; Nodemon `^3.1.14` (development dependency) for automatic restarts.
- **Database** — MongoDB Atlas, accessed through Mongoose using the `MONGODB_URI` environment variable.

No router, state library, or test runner is used; the frontend talks to the API with the browser's built-in `fetch`.

## Application Architecture

Requests flow from the React frontend through the Express REST API and Mongoose to MongoDB Atlas:

```mermaid
graph LR
    Client["React frontend (client)<br/>Vite dev server :5173"] -->|"fetch + VITE_API_URL"| API["Express REST API (server)<br/>/api/tasks, /api/health"]
    API -->|Mongoose models| DB["MongoDB Atlas"]
```

- **`client/`** — The React single-page application. `src/App.jsx` holds the view/filter state and data loading, `src/api/taskApi.js` is the thin `fetch` layer that calls the API using `VITE_API_URL`, and `src/components/` contains `Dashboard`, `TaskList`, `Sidebar`, `TaskModal`, and `DeleteConfirmModal`. It is built and served by Vite.
- **`server/`** — The Express API, organised by concern: `src/config/db.js` connects Mongoose (and fails fast if `MONGODB_URI` is missing), `src/models/Task.js` defines the task schema and its priority/status enums, `src/controllers/taskController.js` implements the CRUD handlers with validation, `src/routes/` wires up the health check and task routes, and `src/middleware/errorMiddleware.js` provides the 404 handler and centralized JSON error responses. `src/server.js` parses JSON, enables CORS for `http://localhost:5173` only, mounts the routes, and starts listening **only after** a successful database connection.

## Setup and Installation Instructions

### Prerequisites

- Node.js v18 or later, and npm
- Git
- A MongoDB Atlas cluster (free tier is enough) — or a local MongoDB instance — and its connection string

### Clone and install

```bash
git clone <repository-url>
cd taskflow-mern
cd server && npm install
cd ../client && npm install
```

### Environment variables

Copy each example file to a real `.env` file and fill in your own values. Never commit `.env` files — they are already covered by `.gitignore`, and the example files contain placeholders only.

Backend — copy `server/.env.example` to `server/.env`:

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
```

Frontend — copy `client/.env.example` to `client/.env`:

```env
VITE_API_URL=http://localhost:5001/api
```

Keep the backend `PORT` and the frontend `VITE_API_URL` port in sync (both default to `5001`).

## Instructions to Run the Application

Start the backend and frontend in separate terminals.

Terminal 1 — backend (development, with Nodemon auto-restart):

```bash
cd server
npm run dev
```

Terminal 2 — frontend:

```bash
cd client
npm run dev
```

Expected local URLs:

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5001`
- Health check: `http://localhost:5001/api/health`

Required environment variables: `MONGODB_URI` (and optionally `PORT`, default `5001`) for the server; `VITE_API_URL` for the client. For a production-mode backend, use `npm start` in `server/` instead of `npm run dev`.

## Screenshots or Short Demonstration

No screenshots or demo recordings exist in this repository yet. A `screenshots/` directory has been created (currently holding only a `.gitkeep` placeholder so it is tracked by Git), and the following captures still need to be taken and placed there with these exact filenames:

- `screenshots/dashboard.png` — the Dashboard view with the four summary cards (Total, Pending, In Progress, Completed), the completion progress bar, and the recent-tasks list.
- `screenshots/task-list.png` — the All Tasks view showing the search box, status and priority filter dropdowns, and task cards with priority/status badges and due dates.
- `screenshots/task-modal.png` — the create/edit task modal showing the title, description, priority, status, and due date fields.

No demo video exists yet; if one is recorded later, it can be added to this section at that time. No placeholder images or external demo links are included.

## AI Development Experience – Code0

Code0 was used throughout the development of TaskFlow as the visual Git client and coding agent. It was used to inspect the existing codebase and repository state (file structure, diffs, declared dependencies), to plan and implement the backend foundation and subsequent features in small, verifiable steps, and to review the resulting files before accepting them. Environment handling was kept safe throughout: `.env` contents were never read or printed, and example files were kept to placeholders only.

One honest limitation from the workflow: at one point, waiting for tasks to continue was paused because `npx nodemon src/server.js` did not end — Nodemon is a long-running development server, so it never exits on its own. Verification therefore leaned on code inspection and the health endpoint rather than waiting for the process to finish.

## Specific Code0 Development Tasks

The following tasks were carried out with Code0 during development, spanning both the backend and the frontend:

1. **Backend foundation** — Inspected the existing server scaffold and implemented the backend foundation under Code0: Mongoose database configuration that connects before the server listens (`src/config/db.js`), the `GET /api/health` route, centralized error and 404 middleware, the Express entry point with JSON parsing and CORS restricted to `http://localhost:5173`, the `dev`/`start` npm scripts, and a placeholder-only `server/.env.example` — all without modifying the React frontend.
2. **Task CRUD API** — Implemented the task model with priority/status enums and due date, the controller handlers with ObjectId and payload validation, and the REST routes (`GET/POST /api/tasks`, `GET/PUT/DELETE /api/tasks/:id`), including title search and status/priority query filters.
3. **Frontend API integration** — Built the frontend data layer (`client/src/api/taskApi.js`) using `fetch` against `VITE_API_URL`, covering list/create/update/delete and wiring error messages back to the UI.
4. **React UI** — Implemented the dashboard statistics and completion progress, the task list with title search and status/priority filters, the responsive sidebar (slide-over drawer on mobile), the create/edit modal including the due-date field, and the delete confirmation dialog.
5. **Repository preparation for submission** — Inspected Git status and diffs, verified that `.gitignore` excludes `.env` files, `node_modules`, and build output, confirmed the `.env.example` files contain placeholders only, and prepared this README — noting that continuing verification was at one point paused because `npx nodemon src/server.js` did not end.
