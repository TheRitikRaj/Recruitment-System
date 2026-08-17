# Ledger — Online Recruitment System

A full-stack recruitment platform built on the MERN stack (MongoDB, Express, React, Node.js) with Tailwind CSS.

- **Admin module** — post/edit/close job openings, review and update every application's status, add internal notes, and browse applicant records.
- **Applicant module** — register, browse open roles, apply with a cover letter and resume link, and track application status from a personal dashboard.

## Project structure

```
recruitment-system/
├── backend/     Express + MongoDB API (JWT auth, role-based access)
└── frontend/    React (Vite) + Tailwind CSS
```


```
PORT=5000
MONGO_URI=mongodb+srv://ritikraj7204_db_user:Ritik1234@recruitmentsystem.ewg7vor.mongodb.net/recruitment_system?appName=recruitmentsystem
JWT_SECRET=myrecruitmentapp2026supersecretkey123
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```


This creates: `admin@recruit.com` / `Admin@123`.

Start the API:

npm run dev

The API runs at `http://localhost:5000/api` (health check at `/api/health`).

## 2. Frontend setup

Visit `http://localhost:5173`.

## 3. Using the app

- Register a new account at `/register` to use the **applicant module**: browse `/jobs`, view a role, submit an application, and track it under `/my-applications`.
- Sign in with the seeded admin account to use the **admin module** at `/admin`: view dashboard stats, manage job posts (`/admin/jobs`), review and update applications (`/admin/applications`), and browse applicant records (`/admin/applicants`).

## API overview

| Method | Route                          | Access         | Purpose                          |
|--------|--------------------------------|----------------|-----------------------------------|
| POST   | /api/auth/register             | Public         | Create applicant account          |
| POST   | /api/auth/login                | Public         | Login                             |
| GET    | /api/auth/me                   | Authenticated  | Current user profile              |
| PUT    | /api/auth/me                   | Authenticated  | Update profile                    |
| GET    | /api/jobs                      | Public (+admin)| List jobs (admin sees all statuses) |
| GET    | /api/jobs/:id                  | Public         | Job details                       |
| POST   | /api/jobs                      | Admin          | Create job post                   |
| PUT    | /api/jobs/:id                  | Admin          | Edit job post                     |
| DELETE | /api/jobs/:id                  | Admin          | Delete job post                   |
| GET    | /api/jobs/stats/summary        | Admin          | Dashboard stats                   |
| POST   | /api/applications               | Applicant      | Apply to a job                    |
| GET    | /api/applications/mine          | Applicant      | My applications                   |
| DELETE | /api/applications/:id           | Applicant      | Withdraw application              |
| GET    | /api/applications                | Admin         | All applications (filterable)     |
| PUT    | /api/applications/:id            | Admin         | Update status / notes             |
| GET    | /api/users/applicants            | Admin         | List applicant records            |
| GET    | /api/users/applicants/:id        | Admin         | Applicant profile + history       |

## Notes
