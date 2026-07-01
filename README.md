# 📋 TaskTracker — MERN Stack

> A full-stack Task Tracker web application built for the **COLL-EDGE CONNECT** Full Stack Developer Intern Assignment.

**Live Demo:** [https://task-tracker-mern-ui.onrender.com](https://task-tracker-mern-ui.onrender.com)  
**Backend API:** [https://task-tracker-mern-api.onrender.com](https://task-tracker-mern-api.onrender.com)

---

## ✨ Features

### Mandatory
- ✅ **Full CRUD** — Create, Read, Update, Delete tasks
- ✅ **Form Validation** — Client-side (react-hook-form) + Server-side (express-validator)
- ✅ **REST API** — 6 endpoints with proper HTTP methods/status codes
- ✅ **MongoDB Integration** — Mongoose ODM with schema validation and indexes
- ✅ **Responsive UI** — Mobile-first, works on all screen sizes
- ✅ **Dynamic Updates** — No page refresh, optimistic UI updates
- ✅ **Deployed** — Render (backend) + Render (frontend static site)

### Bonus
- 🎯 **Filter & Sort** — By status, priority; sort by date/priority/title
- 🔍 **Live Search** — Debounced search across title, description, and tags
- 🔔 **Toast Notifications** — Real-time feedback on all actions
- 🧩 **Reusable Components** — Badge, Modal, TaskCard, TaskForm, SkeletonGrid
- 🌓 **Dark/Light Mode** — Toggle with localStorage persistence
- 📅 **Due Dates** — With overdue detection and visual warnings
- 🏷️ **Tags** — Label tasks with up to 10 tags
- 📊 **Dashboard Stats** — Live task count by status
- ⚡ **Optimistic Updates** — Status changes reflected instantly before API call
- 🔒 **Environment Variables** — `.env` for both frontend and backend

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js + Vite |
| Styling | Vanilla CSS (dark glassmorphism) |
| State | React Context API |
| Forms | react-hook-form |
| HTTP Client | Axios |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Validation | express-validator |
| Notifications | react-hot-toast |
| Icons | lucide-react |
| Date Utils | date-fns |

---

## 📁 Project Structure

```
task-tracker/
├── backend/
│   ├── src/
│   │   ├── controllers/taskController.js
│   │   ├── middleware/errorHandler.js
│   │   ├── models/Task.js
│   │   ├── routes/taskRoutes.js
│   │   └── server.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/tasksApi.js
    │   ├── components/
    │   │   ├── Badge.jsx
    │   │   ├── ConfirmDelete.jsx
    │   │   ├── FilterBar.jsx
    │   │   ├── Modal.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── SkeletonGrid.jsx
    │   │   ├── StatsBar.jsx
    │   │   ├── TaskCard.jsx
    │   │   └── TaskForm.jsx
    │   ├── context/TaskContext.jsx
    │   ├── hooks/useUtils.js
    │   ├── pages/Dashboard.jsx
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env
    └── package.json
```

---

## 🚀 Local Setup

### Prerequisites
- Node.js >= 18
- MongoDB running locally **or** a MongoDB Atlas URI

### 1. Clone & Install

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure Environment

```bash
# Backend
cp backend/.env.example backend/.env
# Edit MONGO_URI if using Atlas

# Frontend
cp frontend/.env.example frontend/.env
# VITE_API_URL defaults to http://localhost:5000/api
```

### 3. Run

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000  
API Health: http://localhost:5000/api/health

---

## 📡 API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Server health check |
| GET | `/api/tasks` | Get all tasks (filtering/sorting/search) |
| GET | `/api/tasks/:id` | Get a single task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH | `/api/tasks/:id/status` | Quick status update |
| DELETE | `/api/tasks/:id` | Delete a task |

### Query Parameters for `GET /api/tasks`
| Param | Values | Description |
|---|---|---|
| `status` | `todo`, `in-progress`, `done` | Filter by status |
| `priority` | `low`, `medium`, `high` | Filter by priority |
| `search` | string | Search title/description/tags |
| `sort` | `createdAt`, `dueDate`, `priority`, `title` | Sort field |
| `order` | `asc`, `desc` | Sort direction |

---

## 🌐 Deployment

### Backend → Render
1. Push to GitHub
2. Create a **Web Service** on [render.com](https://render.com)
3. Root directory: `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add env vars: `MONGO_URI`, `CLIENT_ORIGIN`, `NODE_ENV=production`

### Frontend → Render Static Site
1. Push to GitHub
2. Create a **Static Site** on [render.com](https://render.com)
3. Build command: `cd frontend && npm install && npm run build`
4. Publish directory: `frontend/dist`
5. Add env var: `VITE_API_URL=https://task-tracker-mern-api.onrender.com/api`
6. Deploy!

---

## 📄 License
MIT — Built for the COLL-EDGE CONNECT internship assignment.
