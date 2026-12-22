# 📋 Task Manager – Full Stack MERN Task Management Platform

**Task Manager** is a full-stack Task & Team Management platform built with the MERN stack. Engineered for both **Admins** and **Team Members**, it combines role-based dashboards, interactive task and checklist tracking, Recharts analytics, Excel report exports, and persistent light/dark mode.

---

## 📌 Table of Contents
- [🌟 Key Highlights](#-key-highlights)
- [🛠 Technology Stack & Engineering Choices](#-technology-stack--engineering-choices)
- [🚀 Getting Started (Local Development)](#-getting-started-local-development)
- [📥 Installation](#-installation)
- [📁 Project Architecture](#-project-architecture)
- [🎯 Application Workflows](#-application-workflows)
- [🔒 Security & Best Practices](#-security--best-practices)
- [🌐 Deployment & Production Readiness](#-deployment--production-readiness)
- [🤝 Contribution Guidelines](#-contribution-guidelines)
- [👨‍💻 About the Developer](#-about-the-developer)
- [🙏 Acknowledgments & References](#-acknowledgments--references)
- [📞 Contact & Support](#-contact--support)

---

## 🌟 Key Highlights

### 📊 Dashboard & Analytics
- Role-based dashboards for **Admins** (`/admin/dashboard`) and **Members** (`/user/dashboard`)
- Real-time task distribution summary (`All`, `Pending`, `In Progress`, `Completed`)
- Interactive **Task Distribution** donut chart and **Task Priority Levels** bar chart powered by **Recharts**
- Time-of-day dynamic greetings (`Good Morning`, `Good Afternoon`, `Good Evening`) and recent tasks table

### ✅ Task & Checklist Management
- **Create & Edit Tasks:** Title, description, priority (`Low`, `Medium`, `High`), due date, assignees, attachments, and interactive TODO checklists
- **Auto-Progress & Status Sync:** Toggling checklist items automatically recalculates task progress (`0–100%`) and updates status (`Pending` → `In Progress` → `Completed`)
- **Status Filtering:** Filter tasks by `All`, `Pending`, `In Progress`, and `Completed` with live counts
- **Member Self-Service:** Both admins and members can create tasks and edit their assigned tasks

### 👥 Team & Reporting
- **Team Members View (Admin):** View all members with per-user `Pending`, `In Progress`, and `Completed` task counts
- **Excel Report Exports (Admin):** Download task reports and user-task reports as `.xlsx` spreadsheets powered by **ExcelJS**
- **Profile Image Uploads:** Upload profile photos via **Multer**

### 🎨 UI / UX Engineering
- Clean SaaS layout with collapsible sidebar, mobile drawer, and responsive grid
- Persistent **Light & Clear-Black Dark Mode** (`localStorage` + `ThemeContext`)
- Route-level code splitting with `React.lazy()` and `<Suspense>`
- Toast notifications with **React Hot Toast**

---

## 🛠 Technology Stack & Engineering Choices

### 🎨 Frontend
- **React 19** & **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM**
- **Axios** (with JWT request & error interceptors)
- **Context API** (`UserContext`, `ThemeContext`)
- **Recharts** (Pie & Bar charts)
- **React Hot Toast**
- **React Icons** & **Moment.js**

### ⚙ Backend
- **Node.js** & **Express.js** (ES Modules)
- **MongoDB** & **Mongoose**
- **JWT (`jsonwebtoken`)** & **`bcryptjs`**
- **Multer** (image uploads)
- **ExcelJS** (`.xlsx` report generation)
- **CORS** & **dotenv**

---

## 🚀 Getting Started (Local Development)

### ✅ Prerequisites
- Node.js (v18+)
- MongoDB Atlas (or local MongoDB instance)

---

## 📥 Installation

### 🔹 Clone the repository
```bash
git clone https://github.com/vedant0706/TASKMANAGER.git
cd TASKMANAGER
```

### ⚙️ Environment Variables
Create a `.env` file inside the `backend/` folder (see `backend/.env.example`):

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
ADMIN_INVITE_TOKEN=your_admin_invite_token
PORT=8000
CLIENT_URL=http://localhost:5173
```

*(Optional)* Create a `.env` file inside `frontend/Task-Manager/`:

```env
VITE_API_URL=http://localhost:8000
```

### ▶️ Run the Application

#### 1. Install dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend/Task-Manager
npm install
```

#### 2. Start development servers
🚀 **Backend:**
```bash
cd backend
npm run dev
```

🌐 **Frontend:**
```bash
cd frontend/Task-Manager
npm run dev
```

---

## 📁 Project Architecture

```text
TASKMANAGER/
├── backend/
│   ├── config/             # MongoDB connection (db.js)
│   ├── controllers/        # authController, taskController, userController, reportController
│   ├── middlewares/        # protect, adminOnly, multer uploadMiddleware
│   ├── models/             # Mongoose schemas (User, Task)
│   ├── routes/             # Express routes (auth, users, tasks, reports)
│   ├── uploads/            # Uploaded profile images
│   ├── .env.example        # Environment variable template
│   ├── server.js           # Express app & entry point
│   └── package.json
│
├── frontend/
│   └── Task-Manager/
│       ├── public/
│       ├── src/
│       │   ├── assets/     # Images & static assets
│       │   ├── components/ # Cards, Charts, Inputs, Layouts, Modal, Navbar, SideMenu
│       │   ├── context/    # UserContext, ThemeContext
│       │   ├── hooks/      # uesUserAuth
│       │   ├── pages/      # Auth, Admin (Dashboard, ManageTasks, CreateTask, ManageUsers), User
│       │   ├── routes/     # PrivateRoute
│       │   ├── utils/      # axiosInstance, apiPaths, data, helper, uploadImage
│       │   ├── App.jsx
│       │   └── index.css
│       ├── vercel.json     # Frontend SPA rewrite config
│       └── package.json
│
└── README.md
```

---

## 🎯 Application Workflows

- **👤 Authentication & Roles:** Register with an optional **Admin Invite Token** for admin access, or sign up as a standard member. JWT tokens are stored and attached automatically via Axios interceptors.
- **📊 Admin Workflow:** View organization-wide task analytics, assign tasks to team members, track progress, edit/delete tasks, and export `.xlsx` reports for tasks and users.
- **✅ Member Workflow:** View assigned tasks, create new tasks, update task details, toggle TODO checklist items to auto-update progress, and open task attachments.

---

## 🔒 Security & Best Practices
- JWT-based route protection (`protect`) and role-based authorization (`adminOnly`)
- Password hashing with `bcryptjs`
- Environment-based secret management (`.env` excluded via `.gitignore`)
- Strict CORS origin configuration via `CLIENT_URL`

---

## 🌐 Deployment & Production Readiness
- **Frontend:** Vercel (Root Directory: `frontend/Task-Manager`, SPA rewrites via `vercel.json`)
- **Backend:** Vercel Serverless (`https://task-manager-app-backend-rho.vercel.app`)
- **Database:** MongoDB Atlas

---

## 🤝 Contribution Guidelines

Contributions are welcome 💙

```bash
git checkout -b feature/YourFeatureName
git commit -m "Add: YourFeatureName"
git push origin feature/YourFeatureName
# Open a Pull Request 🚀
```

---

## 👨‍💻 About the Developer

**Vedant Jadhav**

- 💡 Full Stack Developer | MERN Stack Enthusiast
- 🐙 GitHub: https://github.com/vedant0706
- 💼 LinkedIn: https://www.linkedin.com/in/vedant-jadhav-0b1947340
- 🌐 Portfolio: https://jadhavvedant.vercel.app

---

## 🙏 Acknowledgments & References
Special thanks to:
- ⚛ React Community
- 🍃 MongoDB Documentation
- 🎨 Tailwind CSS
- 📊 Recharts
- 🌍 Open-source Contributors

---

## 📞 Contact & Support
- 📧 Email: vedantjadhav173@gmail.com
- 🐞 GitHub Issues: Open an issue in this repository

---

🌐 Live Demo (Production)

🚀 Live Project:
🔗 https://task-manager-app-frontend-lake.vercel.app/login


---

Built to demonstrate real-world full-stack engineering skills  
Made with ❤️ by **Vedant Jadhav**
