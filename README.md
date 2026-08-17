# Ledger — Online Recruitment System

A modern, full-stack recruitment platform built on the MERN stack (**MongoDB**, **Express**, **React**, **Node.js**) with **Tailwind CSS**.

---

## 🌟 Key Features

### 👤 Applicant Module
- **Browse & Filter Open Roles**: Filter job openings by department, employment type, or keyword search with instant debounced updates.
- **Detailed Job Overview**: 2-column job dashboard showcasing responsibilities, qualifications, required skills, salary range, and company badges.
- **Multi-Field Job Application**: Modern application modal supporting full personal details, education history (university, graduation year), work experience, skills, cover letter, and resume dropzone.
- **Applicant Dashboard**: Personal dashboard (`/my-applications`) to track application status (*Applied*, *Under Review*, *Shortlisted*, *Interview*, *Hired*, *Rejected*) and view admin notes.
- **Profile Management**: Dedicated applicant profile modal with password view toggles, contact info, headline, and skill tags.

### 🛡️ Admin Console
- **Recruitment Dashboard**: Real-time stats on total job posts, open roles, candidate applications, and hiring ratios.
- **Job Management**: Create, edit, publish, draft, or close job postings with preset industry department categories (`Engineering & Tech`, `Product & Design`, `Sales & Marketing`, `Human Resources`, etc.) and custom department support.
- **Application Pipeline**: Review candidate profiles, update application status with custom reviewer notes, and filter applications by job or status.
- **Applicant Directory**: Comprehensive candidate list with detailed application histories.

---

## 🛠️ Technology Stack

- **Frontend**: React (Vite), React Router v6, Axios, Tailwind CSS
- **Backend**: Node.js, Express.js, MongoDB with Mongoose ORM
- **Authentication**: JSON Web Tokens (JWT) stored securely with role-based middleware (`applicant` & `admin`)
- **Password Security**: Salted hashing with `bcryptjs`

---

## 📁 Project Structure

```
recruitment-system/
├── backend/
│   ├── config/              # MongoDB connection configuration
│   ├── controllers/         # Controller logic (auth, jobs, applications, users)
│   ├── middleware/          # JWT auth & role authorization middleware
│   ├── models/              # Mongoose schemas (User, Job, Application)
│   ├── routes/              # Express API routes
│   ├── seedAdmin.js         # Script to seed default administrator
│   └── server.js            # Express server entry point
│
└── frontend/
    ├── src/
    │   ├── api/             # Axios instance configured with base URL
    │   ├── components/      # Reusable UI components (Navbar, JobCard, ApplyModal, ProfileModal, StatusStamp)
    │   ├── context/         # AuthContext for user state & persistence
    │   ├── pages/           # Application pages (Jobs, JobDetails, MyApplications, Login, Register)
    │   │   └── admin/       # Admin console pages (Dashboard, JobPosts, JobForm, Applications, Applicants)
    │   └── index.css        # Ledger design system tokens & Tailwind CSS utilities
    └── package.json
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18 or higher)
- MongoDB Database (Local instance or MongoDB Atlas URI)

---

### 2. Backend Setup

1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `backend/` directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_jwt_key
   JWT_EXPIRES_IN=7d
   CLIENT_URL=http://localhost:5173
   ```

4. Seed the default Admin user:
   ```bash
   npm run seed
   ```
   > **Default Admin Credentials**:
   > - **Email**: `admin@recruit.com`
   > - **Password**: `Admin@123`

5. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend API will run on `http://localhost:5000`.

---

### 3. Frontend Setup

1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The application will run on `http://localhost:5173`.

---

## 📡 API Overview

| Method | Route | Access | Description |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Public | Register a new applicant account |
| **POST** | `/api/auth/login` | Public | User authentication & JWT token issuance |
| **GET** | `/api/auth/me` | Authenticated | Retrieve current authenticated user details |
| **PUT** | `/api/auth/me` | Authenticated | Update user profile & change password |
| **GET** | `/api/jobs` | Public (+Admin) | List active jobs (Admin sees all statuses) |
| **GET** | `/api/jobs/:id` | Public | Retrieve detailed job posting |
| **POST** | `/api/jobs` | Admin | Create a new job opening |
| **PUT** | `/api/jobs/:id` | Admin | Update job details or status |
| **DELETE**| `/api/jobs/:id` | Admin | Remove job post and related applications |
| **GET** | `/api/jobs/stats/summary` | Admin | Retrieve recruitment dashboard analytics |
| **POST** | `/api/applications` | Applicant | Submit a multi-field job application |
| **GET** | `/api/applications/mine` | Applicant | Retrieve current applicant's applications |
| **DELETE**| `/api/applications/:id` | Applicant | Withdraw submitted application |
| **GET** | `/api/applications` | Admin | List & filter all applicant submissions |
| **PUT** | `/api/applications/:id` | Admin | Update application status & reviewer notes |
| **GET** | `/api/users/applicants` | Admin | Fetch applicant records directory |

---

## 🎨 Design System

The application uses the **Ledger Design System** based on clean CSS tokens:
- **`Ink` (`#182437`)**: Primary dark tone for headings, primary buttons, & brand elements.
- **`Paper` (`#EFF1EA`)**: Warm background tone for maximum readability.
- **`Paper-Raised` (`#F8F9F4`)**: Elevated card and modal backgrounds.
- **`Line` (`#D8D9CE`)**: Border and divider accents.
- **`Moss` (`#3F6C4C`)**: Success indicators and applicant portal badges.
- **`Brick` (`#B0483F`)**: Error notices and withdrawal actions.

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
