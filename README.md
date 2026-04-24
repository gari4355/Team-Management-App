# 🔵 Team App — Student Team Members Management

> **Course:** 21CSS301T – Full Stack Development  
> **Assessment:** CLAT-2 (Online Assessment)  
> **Year/Sem:** III Year / VI Sem

A full-stack web application to manage student team members, built with **React.js**, **Node.js + Express**, and **MongoDB**.

---

## 📁 Project Structure

```
team-app/
├── backend/
│   ├── models/Member.js       # Mongoose schema
│   ├── routes/members.js      # API routes
│   ├── uploads/               # Uploaded profile images
│   ├── server.js              # Express entry point
│   ├── .env                   # Environment variables
│   └── package.json
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── App.js             # Router setup
    │   ├── index.js
    │   ├── index.css          # Global styles
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── Navbar.css
    │   └── pages/
    │       ├── Home.js / .css
    │       ├── AddMember.js / .css
    │       ├── ViewMembers.js / .css
    │       └── MemberDetails.js / .css
    └── package.json
```

---

## 🚀 Installation & Running

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally on port 27017) or a MongoDB Atlas URI

### 1. Clone the repo
```bash
git clone https://github.com/<your-username>/<team-name>.git
cd team-app
```

### 2. Backend setup
```bash
cd backend
npm install
# Edit .env if needed (MONGO_URI, PORT)
npm start          # or: npm run dev (with nodemon)
```
Backend runs on **http://localhost:5000**

### 3. Frontend setup
```bash
cd ../frontend
npm install
npm start
```
Frontend runs on **http://localhost:3000**

---

## 🔌 API Endpoints

| Method | Endpoint            | Description                  |
|--------|---------------------|------------------------------|
| GET    | `/members`          | Get all team members         |
| GET    | `/members/:id`      | Get a single member by ID    |
| POST   | `/members`          | Add a new member (multipart) |
| DELETE | `/members/:id`      | Delete a member              |

Also available at `/api/members` and `/api/members/:id` for browser testing.

### POST `/members` — Form fields
| Field        | Required | Type   |
|-------------|----------|--------|
| name        | ✅       | text   |
| roll        | ✅       | text   |
| year        | ✅       | text   |
| degree      | ✅       | text   |
| email       | ✅       | email  |
| role        | ✅       | text   |
| project     | ❌       | text   |
| hobbies     | ❌       | text   |
| certificate | ❌       | text   |
| internship  | ❌       | text   |
| aboutYourAim| ❌       | text   |
| image       | ❌       | file   |

---

## 📄 Pages

| Route            | Page             | Marks |
|------------------|------------------|-------|
| `/`              | Home Page        | 10    |
| `/add`           | Add Member Page  | 10    |
| `/view`          | View Members     | 5     |
| `/member/:id`    | Member Details   | 5     |

---

## 🛠 Tech Stack
- **Frontend:** React 18, React Router v6, Axios
- **Backend:** Node.js, Express 4, Mongoose 8, Multer
- **Database:** MongoDB
- **Styling:** Custom CSS with CSS variables
