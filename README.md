# TaskFlow – Personal Task Manager

TaskFlow is a full-stack MERN (MongoDB, Express, React, Node.js) personal task management application built with a clean productivity dashboard, RESTful API, and MongoDB Atlas persistence.

## Features and Functionality

- **Task CRUD**: Create, read, update, and delete tasks with confirmation dialogs
- **Priorities**: Task priority levels (Low, Medium, High) with color-coded badges
- **Statuses**: Task status tracking (Pending, In Progress, Completed) with visual indicators
- **Due Dates**: Set and track task deadlines with calendar integration
- **Search**: Search tasks by title or description
- **Filters**: Filter tasks by status and priority
- **Dashboard Statistics**: Live summary cards showing total tasks, pending, in progress, completed, and completion progress bar
- **Responsive UI**: Sidebar navigation on desktop and slide-over drawer on mobile/tablet

## Technologies Used

- **Frontend**: React 19, Vite 8, CSS
- **Backend**: Node.js, Express 5
- **Database**: MongoDB Atlas, Mongoose 9
- **Tooling**: Nodemon, Oxlint, dotenv, cors

## Application Architecture

The architecture follows a React frontend → Express REST API → Mongoose → MongoDB Atlas flow.

```mermaid
graph LR
    A[React Frontend] -->|VITE_API_URL| B[Express REST API]
    B -->|Mongoose| C[MongoDB Atlas]
    C --> D[Database]
    A -->|Responsive UI| E[Dashboard & Task Management]
    B -->|Validation| F[Input Validation]
    B -->|Error Handling| G[Centralized Error Handling]
```

- **Client (`client/`)**: Single-page React application communicating with the Express API via `fetch` using `VITE_API_URL`
- **Server (`server/`)**: Modular Express application organized into `config/`, `models/`, `controllers/`, `routes/`, and `middleware/` directories. Express starts only after a successful MongoDB connection

## Setup and Installation Instructions

### Prerequisites
- Node.js (v18+ recommended)
- npm
- A MongoDB Atlas cluster (or local MongoDB instance)

### Local Setup Instructions
1. **Install backend dependencies**:
   ```bash
   cd server
   npm install
   ```
2. **Install frontend dependencies**:
   ```bash
   cd ../client
   npm install
   ```

### Environment Variable Setup
#### Backend (`server/.env`)
Copy `server/.env.example` to `server/.env` and fill in your MongoDB Atlas connection string:
```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
```

#### Frontend (`client/.env`)
Copy `client/.env.example` to `client/.env`:
```env
VITE_API_URL=http://localhost:5001/api
```

## Instructions to Run the Application

### Startup Commands
- **Backend (development)**:
  ```bash
  cd server
  npm run dev
  ```
- **Backend (production)**:
  ```bash
  cd server
  npm start
  ```
- **Frontend (development)**:
  ```bash
  cd client
  npm run dev
  ```

### Expected URLs
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5001`

## Screenshots or Short Demonstration

The following screenshots need to be captured and placed in the `screenshots/` directory:

- **Dashboard View**: Screenshot of Dashboard with summary cards and progress bar (filename: `dashboard.png`)
- **All Tasks View**: Screenshot of Task list with filters and priority/status badges (filename: `tasks.png`)
- **Create/Edit Modal**: Screenshot of TaskModal form (filename: `modal.png`)

## AI Development Experience – Code0

Code0 was used as a visual Git client to assist with code inspection, implementation, debugging, and development workflow. It helped identify code structure, verify file contents, and ensure proper repository organization.

## Specific Code0 Development Tasks

1. Verified the repository structure and file organization using Code0's file listing capabilities
2. Confirmed environment variable setup using Code0's file reading capabilities
3. Reviewed the README.md content for completeness and accuracy

I still need to capture the required screenshots to complete the documentation.