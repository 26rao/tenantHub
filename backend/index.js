const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config(); // Load .env variables

const authRoutes = require('./routes/auth');
const noticesRoutes = require('./routes/notices');
const complaintsRoutes = require('./routes/complaints');
const rentRoutes = require('./routes/rent');
const bookingsRoutes = require('./routes/bookings');
const adminRoutes = require('./routes/admin');
const complaintNotesRoutes = require('./routes/complaintNotes');
const notificationRoutes = require('./routes/notifications');
const activityRoutes = require('./routes/activity');
const analyticsRoutes = require('./routes/analytics');

const app = express();
const server = http.createServer(app);

// 🌐 CORS setup: allow Vercel frontend and localhost
app.use(cors({
  origin: ['https://tenanthub.vercel.app', 'http://localhost:5173'],
  credentials: true,
}));

// 🔧 Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: ['https://tenanthub.vercel.app', 'http://localhost:5173'],
    credentials: true,
  }
});

// Socket.IO connection handler
io.on('connection', (socket) => {
  console.log('✅ Client connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('❌ Client disconnected:', socket.id);
  });
});

// Export io for use in routes
global.io = io;

// 🔧 Middlewares
app.use(express.json());

// 📦 Routes
app.use('/api/auth', authRoutes);
app.use('/api/notices', noticesRoutes);
app.use('/api/complaints', complaintsRoutes);
app.use('/api/complaints', complaintNotesRoutes);
app.use('/api/rent', rentRoutes);
app.use('/api/bookings', bookingsRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/activity', activityRoutes);
app.use('/api/admin/analytics', analyticsRoutes);

// 🚀 Connect to MongoDB & Start Server
const PORT = process.env.PORT || 5000;

console.log('MONGO_URI:', process.env.MONGO_URI); // optional: for debugging only

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('✅ MongoDB connected successfully');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    console.log('⚠️  Server will start anyway for development purposes');
  });

// Start server regardless of MongoDB connection status
server.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🌐 Frontend should connect to: http://localhost:${PORT}/api`);
  console.log(`🔌 Socket.IO ready for real-time connections`);
});
