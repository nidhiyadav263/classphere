# ClassSphere - Complete Setup Guide

## 🎯 Overview
ClassSphere is a full-stack education platform with:
- **Frontend**: HTML/CSS/JavaScript with Socket.IO chat
- **Backend**: Node.js + Express with MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Database**: MongoDB Atlas (Cloud)
- **Real-time**: Socket.IO for live chat

---

## 📋 Requirements
- Node.js v18+ ([nodejs.org](https://nodejs.org))
- MongoDB Atlas Account (Free) ([mongodb.com/atlas](https://mongodb.com/atlas))
- Git

---

## 🚀 Local Setup (Windows/Mac/Linux)

### Step 1: Setup MongoDB Atlas (Free Cloud Database)

1. Go to **[mongodb.com/atlas](https://mongodb.com/atlas)**
2. Click **"Try Free"**
3. Sign up with email
4. Create Organization → Create Project
5. **Build a Cluster**:
   - Choose **M0 Sandbox** (Free)
   - Cloud Provider: AWS
   - Region: India (ap-south-1)
   - Click **"Create"** (wait 1-2 mins)

6. **Create Database Access (Username/Password)**:
   - Go to **Security** → **Database Access**
   - Click **"Add New Database User"**
   - Username: `admin`
   - Password: (generate secure password, save it!)
   - User Privileges: **Atlas Admin**
   - Click **"Add User"**

7. **Whitelist IP Address**:
   - Go to **Security** → **Network Access**
   - Click **"Add IP Address"**
   - Select **"Allow Access from Anywhere"** (for development)
   - Click **"Confirm"**

8. **Get Connection String**:
   - Go to **Databases** → Click **"Connect"**
   - Select **"Drivers"**
   - Copy the connection string:
   ```
   mongodb+srv://admin:PASSWORD@cluster0.xxxxx.mongodb.net/classsphere?retryWrites=true&w=majority
   ```
   - Replace `PASSWORD` with your database password
   - Save this! ⭐

### Step 2: Download & Setup Project

```bash
# 1. Clone or download the project
git clone https://github.com/nidhiyadav263/ClassSphere.git
cd ClassSphere

# 2. Install dependencies
npm install

# 3. Create .env file (copy from .env.example)
# Edit .env and add:
# - Your MongoDB Atlas connection string
# - JWT Secret (any random string)

# 4. Start the server
npm start
# or with auto-reload:
npm run dev
```

### Step 3: Test Locally

1. Open browser → **http://localhost:3000**
2. You should see the ClassSphere homepage
3. Click **"Get Started"** → **Register**
4. Fill in details:
   - Name: Test User
   - Email: test@school.edu
   - Password: Test@123
   - Role: Student
5. Click **"Create account"**
6. You should be redirected to Timetable page ✅

### Step 4: Test Chat

1. Open DevTools (F12)
2. Check Console for socket connection
3. Type message in chatbox → Should appear immediately

---

## 📁 Project Structure

```
ClassSphere/
├── server.js                 # Main backend server
├── package.json             # Dependencies
├── .env                     # Configuration (NEVER commit!)
├── .env.example             # Template
│
├── assets/
│   ├── style.css            # Global styles
│   └── app.js               # Frontend logic + Socket.IO
│
├── index.html               # Homepage
├── login.html               # Login page
├── register.html            # Registration page
├── timetable.html           # Student timetable
├── teacher-dashboard.html   # Teacher panel
├── admin-dashboard.html     # Admin panel
├── notes.html               # Notes/materials
├── notification.html        # Notifications
├── chatbox.html             # Chat page
│
├── uploads/                 # Files (auto-created)
├── README.md               # This file
└── .gitignore
```

---

## 🔐 Security Features

✅ **JWT Authentication** - Tokens expire after 7 days
✅ **Password Hashing** - bcrypt (10 rounds)
✅ **Role-Based Access** - Student/Teacher/Admin
✅ **Protected Routes** - All API endpoints protected
✅ **HTTPS Ready** - For production deployment

---

## 🌐 Deploy to Production

### Option 1: Render (Backend) + Vercel (Frontend)

#### Backend on Render:

1. Go to **[render.com](https://render.com)**
2. Sign up with GitHub
3. Create **New Web Service**
4. Connect your GitHub repo
5. Set **Build Command**: `npm install`
6. Set **Start Command**: `npm start`
7. Add **Environment Variables**:
   - `MONGO_URI`: Your MongoDB Atlas URI
   - `JWT_SECRET`: Generate a strong key
   - `NODE_ENV`: `production`
8. Click **"Create Web Service"**
9. Wait for deployment (2-3 mins)
10. Copy the **URL** (e.g., `https://classsphere.onrender.com`)

#### Frontend on Vercel:

1. Go to **[vercel.com](https://vercel.com)**
2. Sign up with GitHub
3. Import project
4. Set **API Endpoint** in `assets/app.js`:
   ```javascript
   const API_URL = 'https://classsphere.onrender.com';
   ```
5. Deploy

### Option 2: Railway.app (All-in-One)

1. Go to **[railway.app](https://railway.app)**
2. Connect GitHub
3. Deploy project
4. Add **MongoDB** plugin
5. Set environment variables
6. Done! ✅

### Option 3: AWS EC2 (Advanced)

1. Launch EC2 instance (Ubuntu 22.04)
2. SSH into server
3. Install Node.js: `curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash - && sudo apt install nodejs`
4. Clone repo
5. Install: `npm install`
6. Use **PM2** for process management: `npm install -g pm2 && pm2 start server.js`
7. Setup **Nginx** as reverse proxy
8. Install **SSL** with Let's Encrypt

---

## 🐛 Troubleshooting

### "Cannot find module 'mongoose'"
```bash
npm install mongoose bcryptjs jsonwebtoken
```

### "MongoDB connection failed"
- Check MONGO_URI in .env
- Verify IP is whitelisted in MongoDB Atlas
- Check username/password

### "Socket.IO not working"
- Open DevTools → Console
- Look for "websocket connected" message
- Check if server is running on correct port

### "Login redirects to wrong page"
- Check browser's localStorage
- Clear cookies: Ctrl+Shift+Delete
- Try incognito window

---

## 📊 API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user (returns JWT)

### Timetable
- `GET /api/timetables` - Get all timetables
- `POST /api/timetables` - Update timetables (protected)

### Assignments
- `GET /api/assignments` - Get all assignments
- `POST /api/assignments` - Create assignment (protected)

### Attendance
- `POST /api/attendance` - Mark attendance (protected)
- `GET /api/attendance/:studentId` - Get attendance records

### Notices
- `GET /api/notices` - Get all notices
- `POST /api/notices` - Create notice (protected)

---

## 🎓 Learning Path

1. **Understand the Flow**:
   - User registers → Password hashed → Saved to MongoDB
   - User logs in → JWT token created → Stored in browser
   - Each API request → Token verified → Data returned

2. **Modify Features**:
   - Add new fields in Mongoose schemas
   - Add new routes in server.js
   - Update HTML forms to match

3. **Deploy**:
   - Test locally first
   - Push to GitHub
   - Deploy backend to Render
   - Deploy frontend to Vercel

---

## 📞 Support

- **Issues?** Check console logs (DevTools)
- **MongoDB error?** Verify Atlas connection string
- **Port already in use?** Change `PORT` in .env to 3001
- **Need help?** Check GitHub Issues

---

## 📜 License

MIT License - Free to use and modify

**Made with ❤️ for better education**
