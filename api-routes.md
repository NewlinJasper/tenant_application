# API Routes Documentation

Base URL: `http://localhost:5000/api`

## Auth

- `POST /auth/register`
  - Public
  - Body:
    - `name` (string)
    - `email` (string)
    - `password` (string)
    - `organizationName` (string)
    - `role` (`admin` or `member`)
- `POST /auth/login`
  - Public
  - Body:
    - `email`
    - `password`

## Tasks (JWT required)

- `POST /tasks`
  - Roles: admin, member
  - Create a task in current user's organization.
- `GET /tasks?status=&priority=`
  - Roles: admin, member
  - Admin sees all org tasks.
  - Member sees tasks they created, assigned tasks, and currently unassigned tasks.
- `PUT /tasks/:id`
  - Admin can update any org task.
  - Member can only update their own created tasks.
- `DELETE /tasks/:id`
  - Admin can delete any org task.
  - Member can only delete their own created tasks.

## Users (JWT required)

- `GET /users`
  - Admin only
  - Get all users in your organization.

## Activity Logs (JWT required)

- `GET /activity-logs`
  - Admin only
  - Get organization activity logs for task create/update/delete actions.

## Health Check

- `GET /health`
  - Public
  - Returns backend running status.
