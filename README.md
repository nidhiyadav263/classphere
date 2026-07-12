# 🎓 ClassSphere

**ClassSphere** is a full-stack smart classroom management platform that brings students, teachers, and administrators together in one place — live video classes, AI-assisted timetable generation, real-time chat, notes, notices, and secure authentication with OTP-based password recovery.

🔗 **Live Demo:** [classspherebackend.onrender.com](https://classspherebackend.onrender.com)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Role-Based Authentication** | Separate, secure dashboards for Students, Teachers, and Administrators, powered by JWT and bcrypt-hashed passwords |
| 🔑 **OTP Password Recovery** | Forgot-password flow with a one-time code sent via email (or displayed on screen in test mode) |
| 🎥 **Live Video Classes** | Teachers start a class and students join instantly, right inside the app — no third-party meeting links required |
| 🤖 **Auto-Generated Timetables** | Teachers enter subjects and weekly period counts; a scheduling algorithm builds a balanced weekly timetable automatically |
| 💬 **Real-Time Chat** | Instant messaging powered by Socket.IO |
| 📝 **Notes & Notices** | Share study material and announcements across the class |
| 📊 **Assignments & Attendance** | Track and manage coursework and attendance records |

---

## 🛠️ Tech Stack

**Backend**
- Node.js + Express.js
- MongoDB with Mongoose
- JWT authentication & bcrypt password hashing
- Socket.IO for real-time communication
- Nodemailer for transactional email (OTP delivery)

**Frontend**
- HTML5, CSS3, vanilla JavaScript
- Jitsi Meet API for embedded video calls

**Infrastructure**
- MongoDB Atlas (cloud database)
- Render (hosting)
- GitHub (version control)

---

## 📁 Project Structure

```
classphere/
├── backend/
│   ├── server.js              # Express app, API routes, auth, sockets
│   ├── package.json
│   ├── .env                   # Environment variables (not committed)
│   ├── uploads/                # User-uploaded files
│   └── data/                   # Reference JSON fixtures
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── forgot-password.html
│   ├── timetable.html
│   ├── video.html
│   ├── teacher-dashboard.html
│   ├── admin-dashboard.html
│   ├── notes.html
│   ├── notification.html
│   ├── chatbox.html
│   └── assets/
│       ├── style.css
│       └── app.js
│
└── docs/
    ├── SETUP_GUIDE.md
    ├── DEPLOYMENT_GUIDE.md
    ├── QUICK_START.md
    └── TODO.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) (v18 or later)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (or a local MongoDB instance)

### Installation

```bash
# Clone the repository
git clone https://github.com/nidhiyadav263/classphere.git
cd classphere/backend

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file inside the `backend/` folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret_key
PORT=3000

# Optional — enables real OTP emails instead of on-screen testing mode
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### Run locally

```bash
npm start
```

The app will be available at `http://localhost:3000` — the backend serves the frontend automatically, so no separate frontend server is needed.

---

## 🌐 Deployment

This project is deployed using:
- **MongoDB Atlas** for the database
- **Render** for hosting the Node.js backend (which also serves the frontend)

See [`docs/DEPLOYMENT_GUIDE.md`](docs/DEPLOYMENT_GUIDE.md) for full deployment instructions.

---

## 👥 User Roles

| Role | Capabilities |
|---|---|
| **Student** | View timetable, join live classes, access notes and notices |
| **Teacher** | Create timetables, start live classes, post assignments and notices |
| **Administrator** | Full system oversight |

---

## 📄 License

This project is open for educational and personal use.

---

## 🙋 Author

**Nidhi Yadav**
[GitHub](https://github.com/nidhiyadav263)
