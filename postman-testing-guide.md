# Postman Testing Guide

## 1) Start Services

1. Run:
   - `docker-compose up --build`
2. Wait until:
   - MySQL is healthy
   - Backend is listening on `5000`
   - Frontend is running on `3000`

## 2) Create Postman Environment

Add variables:

- `baseUrl` = `http://localhost:5000/api`
- `token` = (empty initially)
- `taskId` = (empty initially)

## 3) Auth Flow

### Register Admin

- Method: `POST`
- URL: `{{baseUrl}}/auth/register`
- Body (JSON):

```json
{
  "name": "Admin User",
  "email": "admin@acme.com",
  "password": "Password123!",
  "organizationName": "Acme",
  "role": "admin"
}
```

Copy `token` from response to environment variable `token`.

### Register Member (same organization)

- Method: `POST`
- URL: `{{baseUrl}}/auth/register`
- Body:

```json
{
  "name": "Member User",
  "email": "member@acme.com",
  "password": "Password123!",
  "organizationName": "Acme",
  "role": "member"
}
```

### Login

- Method: `POST`
- URL: `{{baseUrl}}/auth/login`
- Body:

```json
{
  "email": "admin@acme.com",
  "password": "Password123!"
}
```

## 4) Task CRUD

Add header for protected routes:

- `Authorization: Bearer {{token}}`

### Create Task

- `POST {{baseUrl}}/tasks`

```json
{
  "title": "Finish internship assignment",
  "description": "Implement full-stack app",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2026-05-01"
}
```

Save `id` as `taskId`.

### List Tasks

- `GET {{baseUrl}}/tasks`
- Optional filter:
  - `GET {{baseUrl}}/tasks?status=Pending&priority=High`

### Update Task

- `PUT {{baseUrl}}/tasks/{{taskId}}`

```json
{
  "status": "In Progress",
  "priority": "Medium"
}
```

### Delete Task

- `DELETE {{baseUrl}}/tasks/{{taskId}}`

## 5) Admin-only Endpoints

### Users

- `GET {{baseUrl}}/users`

### Activity Logs

- `GET {{baseUrl}}/activity-logs`

## 6) Tenant Isolation Test

1. Register a second org user:
   - `organizationName: "OtherOrg"`
2. Login as this user.
3. Try fetching/updating task created in `Acme`.
4. You should not be able to access cross-tenant data.
