// ClassSphere Backend Server
// Node.js + Express + MongoDB + JWT + Socket.IO

require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const fs = require('fs');
const bodyParser = require('body-parser');
const multer = require('multer');
let nodemailer;
try { nodemailer = require('nodemailer'); } catch (e) { nodemailer = null; }

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/classsphere')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err.message));

// Middleware
// Serve all frontend HTML/CSS/JS from the frontend folder (sibling of backend)
app.use(express.static(path.join(__dirname, '..', 'frontend')));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Upload setup — keep uploaded files inside backend/uploads
const uploadsPath = path.join(__dirname, 'uploads');
const upload = multer({ dest: uploadsPath });
if (!fs.existsSync(uploadsPath)) fs.mkdirSync(uploadsPath);

// Serve uploaded files at /uploads/<filename> (used by download links in dashboards)
app.use('/uploads', express.static(uploadsPath));

// Schemas
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['Student', 'Teacher', 'Administrator'] },
  resetOTP: String,
  resetOTPExpiry: Date,
  createdAt: { type: Date, default: Date.now }
});

const timetableSchema = new mongoose.Schema({
  day: String,
  period: String,
  subject: String,
  teacher: String,
  updatedAt: { type: Date, default: Date.now }
});

const assignmentSchema = new mongoose.Schema({
  title: String,
  subject: String,
  teacher: String,
  description: String,
  dueDate: Date,
  file: String,
  createdAt: { type: Date, default: Date.now }
});

const attendanceSchema = new mongoose.Schema({
  studentId: mongoose.Schema.Types.ObjectId,
  date: Date,
  status: { type: String, enum: ['Present', 'Absent'] },
  subject: String
});

const noticeSchema = new mongoose.Schema({
  title: String,
  content: String,
  file: String,
  createdAt: { type: Date, default: Date.now }
});

// Models
const liveClassSchema = new mongoose.Schema({
  title: String,
  subject: String,
  teacher: String,
  roomName: { type: String, unique: true },
  status: { type: String, enum: ['active', 'ended'], default: 'active' },
  createdAt: { type: Date, default: Date.now },
  endedAt: Date
});

const User = mongoose.model('User', userSchema);
const Timetable = mongoose.model('Timetable', timetableSchema);
const Assignment = mongoose.model('Assignment', assignmentSchema);
const Attendance = mongoose.model('Attendance', attendanceSchema);
const Notice = mongoose.model('Notice', noticeSchema);
const LiveClass = mongoose.model('LiveClass', liveClassSchema);

// JWT Middleware
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'classsphere_secret');
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// ============ AUTH ROUTES ============
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: 'All fields required' });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword, role });
    await user.save();

    res.json({ success: true, message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    
    if (!email || !password || !role) {
      return res.status(400).json({ error: 'Email, password, and role required' });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) return res.status(401).json({ error: 'Invalid credentials' });

    if (user.role !== role) return res.status(401).json({ error: 'Role mismatch' });

    const token = jwt.sign({ id: user._id, email, role }, process.env.JWT_SECRET || 'classsphere_secret', { expiresIn: '7d' });
    
    res.json({ 
      success: true, 
      token,
      user: { id: user._id, name: user.name, email, role },
      redirectUrl: role === 'Teacher' ? 'teacher-dashboard.html' : role === 'Administrator' ? 'admin-dashboard.html' : 'timetable.html'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ FORGOT PASSWORD / OTP ROUTES ============

// Sends the OTP by email if SMTP is configured (via .env), otherwise
// returns it directly in the response so it can be shown on-screen for testing.
async function sendOTPEmail(toEmail, otp) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!nodemailer || !SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return { sent: false }; // not configured — caller will show OTP on screen instead
  }
  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS }
    });
    await transporter.sendMail({
      from: SMTP_USER,
      to: toEmail,
      subject: 'ClasSphere — Your Password Reset Code',
      text: `Your OTP code is ${otp}. It expires in 10 minutes.`,
      html: `<p>Your ClasSphere password reset code is:</p><h2>${otp}</h2><p>This code expires in 10 minutes.</p>`
    });
    return { sent: true };
  } catch (err) {
    console.error('Email send failed:', err.message);
    return { sent: false };
  }
}

app.post('/api/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: 'No account found with that email' });

    // 6-digit OTP, valid for 10 minutes
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetOTP = otp;
    user.resetOTPExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    const emailResult = await sendOTPEmail(email, otp);

    if (emailResult.sent) {
      res.json({ success: true, message: 'OTP sent to your email.' });
    } else {
      // SMTP not set up yet — hand the OTP back so the frontend can show it directly.
      // This keeps the project fully testable before you configure real email sending.
      res.json({
        success: true,
        message: 'Email is not configured yet, so here is your OTP for testing.',
        devOtp: otp
      });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ error: 'Email and OTP are required' });

    const user = await User.findOne({ email });
    if (!user || !user.resetOTP) return res.status(400).json({ error: 'No OTP request found for this email' });

    if (user.resetOTP !== otp) return res.status(400).json({ error: 'Incorrect OTP' });
    if (new Date() > user.resetOTPExpiry) return res.status(400).json({ error: 'OTP has expired, please request a new one' });

    res.json({ success: true, message: 'OTP verified' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/reset-password', async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword) {
      return res.status(400).json({ error: 'Email, OTP, and new password are required' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    const user = await User.findOne({ email });
    if (!user || !user.resetOTP) return res.status(400).json({ error: 'No OTP request found for this email' });
    if (user.resetOTP !== otp) return res.status(400).json({ error: 'Incorrect OTP' });
    if (new Date() > user.resetOTPExpiry) return res.status(400).json({ error: 'OTP has expired, please request a new one' });

    user.password = await bcrypt.hash(newPassword, 10);
    user.resetOTP = undefined;
    user.resetOTPExpiry = undefined;
    await user.save();

    res.json({ success: true, message: 'Password reset successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ TIMETABLE ROUTES ============
app.get('/api/timetables', async (req, res) => {
  try {
    const timetables = await Timetable.find();
    const grouped = {};
    timetables.forEach(t => {
      if (!grouped[t.day]) grouped[t.day] = {};
      grouped[t.day][t.period] = t.subject;
    });
    res.json(grouped);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/timetables', verifyToken, async (req, res) => {
  try {
    // Clear and rebuild
    await Timetable.deleteMany({});
    const entries = [];
    
    for (const [day, periods] of Object.entries(req.body)) {
      for (const [period, subject] of Object.entries(periods)) {
        if (subject) {
          entries.push({ day, period, subject });
        }
      }
    }
    
    await Timetable.insertMany(entries);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ ASSIGNMENTS ROUTES ============
app.get('/api/assignments', async (req, res) => {
  try {
    const assignments = await Assignment.find().sort({ createdAt: -1 });
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/assignments', verifyToken, upload.single('file'), async (req, res) => {
  try {
    const { title, subject, description, dueDate } = req.body;
    
    const assignment = new Assignment({
      title,
      subject,
      teacher: req.user.email,
      description,
      dueDate: dueDate ? new Date(dueDate) : null,
      file: req.file ? req.file.filename : null
    });
    
    await assignment.save();
    res.json({ success: true, assignment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ ATTENDANCE ROUTES ============
app.post('/api/attendance', verifyToken, async (req, res) => {
  try {
    const { studentId, date, status, subject } = req.body;
    
    const attendance = new Attendance({
      studentId,
      date: new Date(date),
      status,
      subject
    });
    
    await attendance.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/attendance/:studentId', async (req, res) => {
  try {
    const records = await Attendance.find({ studentId: req.params.studentId });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ NOTICES ROUTES ============
app.get('/api/notices', async (req, res) => {
  try {
    const notices = await Notice.find().sort({ createdAt: -1 });
    res.json(notices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/notices', verifyToken, upload.single('file'), async (req, res) => {
  try {
    const { title, content } = req.body;
    
    const notice = new Notice({
      title,
      content,
      file: req.file ? req.file.filename : null
    });
    
    await notice.save();
    res.json({ success: true, notice });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ LIVE CLASS ROUTES ============
// Get all currently active classes (so students can see & join)
app.get('/api/liveclass', async (req, res) => {
  try {
    const classes = await LiveClass.find({ status: 'active' }).sort({ createdAt: -1 });
    res.json(classes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create (start) a new live class — teacher does this
app.post('/api/liveclass', verifyToken, async (req, res) => {
  try {
    const { title, subject } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });

    // Unique room name so each class gets its own Jitsi room
    const roomName = `classsphere-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    const liveClass = new LiveClass({
      title,
      subject,
      teacher: req.user.email,
      roomName
    });

    await liveClass.save();
    res.json({ success: true, liveClass });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// End a class — only the teacher who created it can end it
app.put('/api/liveclass/:id/end', verifyToken, async (req, res) => {
  try {
    const liveClass = await LiveClass.findById(req.params.id);
    if (!liveClass) return res.status(404).json({ error: 'Class not found' });
    if (liveClass.teacher !== req.user.email) {
      return res.status(403).json({ error: 'Only the class creator can end it' });
    }

    liveClass.status = 'ended';
    liveClass.endedAt = new Date();
    await liveClass.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ SOCKET.IO CHAT ============
io.on('connection', (socket) => {
  console.log('👤 User connected:', socket.id);

  socket.on('chat message', (msg) => {
    io.emit('chat message', msg);
  });

  socket.on('disconnect', () => {
    console.log('👤 User disconnected:', socket.id);
  });
});

// ============ START SERVER ============
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`\n🚀 ClassSphere Server Running at http://localhost:${PORT}\n`);
  console.log('📊 MongoDB:', process.env.MONGO_URI ? 'Connected' : 'Using local');
  console.log('🔐 JWT Secret:', process.env.JWT_SECRET ? 'Set' : 'Using default\n');
});
