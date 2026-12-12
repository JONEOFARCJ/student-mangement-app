# Student Management System

React (Vite) frontend + Node.js / Express / Mongoose backend + MongoDB.

```
student-management/
├── backend/    API server (port 5000)
└── frontend/   React app (port 5173)
```

## 1. Backend
```
cd backend
npm install
npm run dev
```
Needs MongoDB running locally, or an Atlas link in `backend/.env` (MONGO_URI).

## 2. Frontend (second terminal)
```
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## API
GET/POST /api/students, GET/PUT/DELETE /api/students/:id, GET /api/health
