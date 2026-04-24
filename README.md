# Multi-Tenant Task Management System

Beginner-friendly full-stack internship assignment project with:

- React + React Router + Axios frontend
- Node.js + Express backend (MVC style)
- MySQL database
- JWT authentication + RBAC
- Dockerized setup with Docker Compose

## Project Structure

```text
backend/
  config/
  controllers/
  middleware/
  models/
  routes/
  utils/
  Dockerfile
  server.js
  .env.example
  package.json

frontend/
  src/
    pages/
    components/
    services/
    context/
    App.js
    index.js
  Dockerfile
  package.json

database/
  schema.sql

docs/
  api-routes.md
  postman-testing-guide.md
```

## Core Features

- Multi-tenant architecture with strict organization-level data isolation
- RBAC:
  - Admin: full organization task control + users + activity logs
  - Member: create tasks, update/delete only their own tasks
- Task CRUD with status and priority filtering
- Auth system:
  - register/login
  - bcrypt password hashing
  - JWT payload contains `userId`, `role`, `organizationId`
- Activity logs for task create/update/delete

## Step-by-Step Run (Docker)

1. Ensure Docker Desktop is running.
2. From project root:

```bash
docker-compose up --build
```

3. Access app:
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:5000/api`
   - MySQL exposed on host port `3307`

## Local Run (Without Docker)

### Backend

1. Copy `backend/.env.example` to `backend/.env`.
2. Set your local DB values.
3. Install and run:

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## Important Endpoints

See complete endpoint details in:

- [`docs/api-routes.md`](docs/api-routes.md)

## Postman Testing

See:

- [`docs/postman-testing-guide.md`](docs/postman-testing-guide.md)

## Assignment Checklist Coverage

- SQL schema: complete (`organizations`, `users`, `tasks`, `activity_logs`)
- Backend: complete (auth, middleware, RBAC, task CRUD, user and logs APIs)
- Frontend: complete (auth screens, dashboard, filters, admin views)
- Docker: complete (frontend, backend, db + compose)
- Docs: complete (README, API docs, Postman guide)
