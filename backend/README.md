# Student Management Backend

Node.js + Express + Mongoose + MongoDB

## Setup
1. Install MongoDB locally (or use a MongoDB Atlas URI).
2. `npm install`
3. Edit `.env` if your MongoDB URI or React port is different.
4. `npm run dev`  (server on http://localhost:5000)

## API
| Method | URL                    | Body                    | Purpose            |
|--------|------------------------|-------------------------|--------------------|
| GET    | /api/health            | -                       | Check server       |
| GET    | /api/students          | -  (`?search=text`)     | List / search      |
| GET    | /api/students/:id      | -                       | One student        |
| POST   | /api/students          | { name, email, course } | Add student        |
| PUT    | /api/students/:id      | { name, email, course } | Update student     |
| DELETE | /api/students/:id      | -                       | Delete student     |
