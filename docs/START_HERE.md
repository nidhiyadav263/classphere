# 🎓 ClassSphere - Complete Project Package

## ✨ Welcome!

This ZIP contains a **complete, production-ready ClassSphere** - a smart education and classroom management platform.

**Everything is ready to run!** Just follow the 3 steps below.

---

## 🚀 START HERE - 3 Quick Steps (30 mins total)

### ✅ STEP 1: MongoDB Setup (5 mins)

1. Go to **https://mongodb.com/atlas**
2. Sign up (free) → Create organization
3. Click **"Build a Cluster"**
   - Choose **M0 Sandbox** (Free)
   - Click **"Create"**
4. Go to **Security** → **Database Access**
   - Click **"Add New Database User"**
   - Username: `admin`
   - Password: (auto-generate and **SAVE IT!**)
   - Click **"Add User"**
5. Go to **Security** → **Network Access**
   - Click **"Add IP Address"**
   - Choose **"Allow Access from Anywhere"**
   - Click **"Confirm"**
6. Go to **Databases** → Click **"Connect"**
   - Select **"Drivers"** → **"Node.js"**
   - Copy the connection string (looks like):
   ```
   mongodb+srv://admin:PASSWORD@cluster0.xxxxx.mongodb.net/classsphere?retryWrites=true&w=majority
   ```

### ✅ STEP 2: Local Setup (10 mins)

```bash
# 1. Open terminal/command prompt in this folder

# 2. Install dependencies
npm install

# 3. Edit .env file
#    - Replace MONGO_URI with your connection string from Step 1
#    - Keep JWT_SECRET as is
#    - Save file

# 4. Start server
npm start

# You should see:
# ✅ MongoDB connected!
# 🚀 ClassSphere Server Running at http://localhost:3000
```

### ✅ STEP 3: Test & Deploy (15 mins)

**Test Locally:**
1. Open **http://localhost:3000**
2. Click **"Get Started"** → **"Register"**
3. Fill form:
   - Name: Test User
   - Email: test@school.edu
   - Password: Test@123
   - Role: Student
4. Click **"Create account"**
5. You should see Timetable page ✅

**Deploy to Production (Pick One):**

**Option A: Render + Vercel (Easiest)**
- Push code to GitHub
- Go to **render.com** → Deploy backend
- Go to **vercel.com** → Deploy frontend
- Done! ✅

**Option B: Railway (All-in-One)**
- Go to **railway.app**
- Import this GitHub repo
- Add MongoDB plugin
- Deploy ✅

---

## 📋 What's Inside

```
📦 ClassSphere/
│
├── 📖 START_HERE.md              ← You are here!
├── 📖 DEPLOYMENT_GUIDE.md        ← Detailed step-by-step
├── 📖 SETUP_GUIDE.md             ← Full troubleshooting
├── 📖 QUICK_START.md             ← Quick reference
├── 📖 README.md                  ← Project overview
│
├── 🔧 server.js                  ← Backend (Express + MongoDB)
├── 📦 package.json               ← Dependencies
├── ⚙️  .env                       ← Configuration (EDIT THIS!)
├── 🔒 .gitignore                 ← Git ignore rules
│
├── 🎨 assets/
│   ├── style.css                 ← All styling
│   └── app.js                    ← Frontend logic + Chat
│
├── 📄 HTML Pages (11 files):
│   ├── index.html                ← Homepage
│   ├── login.html                ← Login page
│   ├── register.html             ← Registration
│   ├── timetable.html            ← Timetable
│   ├── teacher-dashboard.html    ← Teacher panel
│   ├── admin-dashboard.html      ← Admin panel
│   ├── notes.html                ← Notes/materials
│   ├── notification.html         ← Notifications
│   ├── chatbox.html              ← Chat page
│   └── ... (more files)
│
├── 📊 Data Files (sample):
│   ├── timetables.json
│   ├── assignments.json
│   ├── attendance.json
│   ├── notices.json
│   └── teacherAssignments.json
│
└── 📁 uploads/                   ← File storage (auto-created)
```

---

## 🎯 Key Features

✅ **User Authentication**
- Register/Login with email
- Passwords hashed securely
- JWT tokens for sessions

✅ **Real-time Chat**
- Socket.IO powered
- Live messaging
- Works instantly

✅ **Timetable Management**
- View class schedule
- Add/edit classes
- Manage by day/period

✅ **Assignments & Tasks**
- Create assignments
- Upload files
- Track submissions

✅ **Admin Panel**
- Manage all timetables
- Assign teachers
- Track attendance
- Post notices

✅ **Beautiful UI**
- Modern blue theme
- Fully responsive
- Mobile friendly

---

## 📁 File Descriptions

| File | Purpose |
|------|---------|
| `server.js` | Main backend - handles all API routes |
| `package.json` | Lists all npm dependencies |
| `.env` | Configuration file (passwords, database URL) |
| `assets/style.css` | All CSS styling |
| `assets/app.js` | Frontend logic, chat, Socket.IO |
| `index.html` | Homepage |
| `login.html` | Login page |
| `register.html` | Registration page |
| Other `.html` | Dashboard pages, timetable, etc. |

---

## 🔐 Important Notes

### ⚠️ Edit `.env` file NOW

Before running, edit `.env`:

```env
PORT=3000
MONGO_URI=mongodb+srv://admin:PASSWORD@cluster0...   ← REPLACE THIS!
JWT_SECRET=classsphere_secret_key_change_this_in_production
NODE_ENV=development
```

### 🚨 NEVER commit `.env` to GitHub!

The `.gitignore` prevents this automatically.

### 🔑 Keep These Safe

```
MongoDB password
JWT_SECRET
Connection strings
```

---

## 🆘 Quick Troubleshooting

**"MongoDB connection failed"**
- Check MONGO_URI in `.env`
- Verify IP is whitelisted in MongoDB Atlas
- Check password doesn't have special chars

**"Port 3000 already in use"**
- Change PORT in `.env` to 3001
- Or: `lsof -i :3000` then `kill -9 <PID>`

**"npm install fails"**
- Delete `node_modules/` and `package-lock.json`
- Run `npm install` again

**"Socket.IO not working"**
- Open DevTools (F12)
- Check Console for errors
- Server must be running on correct port

---

## 📞 Need Help?

1. **Read DEPLOYMENT_GUIDE.md** - Has step-by-step instructions
2. **Read SETUP_GUIDE.md** - Has troubleshooting
3. **Check console logs** (F12) - Shows what went wrong
4. **Check server terminal** - Shows database errors

---

## 🚀 Next Steps (After Getting It Running)

1. **Customize**
   - Change colors in `assets/style.css`
   - Add more form fields
   - Modify MongoDB schemas

2. **Add Features**
   - Email notifications
   - Video conferencing
   - Mobile app
   - Analytics

3. **Deploy**
   - Push to GitHub
   - Use Render + Vercel
   - Share with users!

---

## 💡 Tech Stack

**Frontend:**
- HTML5, CSS3, JavaScript
- Socket.IO for real-time chat
- No frameworks (vanilla JS)

**Backend:**
- Node.js + Express.js
- MongoDB (cloud database)
- JWT for authentication
- bcryptjs for password hashing

**Deployment:**
- Render or Railway (backend)
- Vercel (frontend)
- MongoDB Atlas (database)

---

## 📊 What You Can Do

✅ Register students/teachers/admins
✅ Login securely
✅ View/manage timetables
✅ Create assignments
✅ Track attendance
✅ Send notices
✅ Real-time chat
✅ Upload files
✅ Role-based access

---

## 🎓 Learning Resources

This project teaches:
- REST API design
- JWT authentication
- MongoDB basics
- Real-time communication
- Deployment strategies
- Security best practices

---

## 📜 License

MIT License - Free to use and modify

---

## 🎉 Ready?

1. Edit `.env` with your MongoDB credentials
2. Run `npm install`
3. Run `npm start`
4. Open http://localhost:3000
5. Register and test!

**Your ClassSphere will be live in 30 minutes!** 🚀

---

**Questions?** Read DEPLOYMENT_GUIDE.md for step-by-step!

**Made with ❤️ for better education**
