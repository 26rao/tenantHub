const express = require('express');
const jwt = require('jsonwebtoken');
const Notice = require('../models/Notice');
const mongoose = require('mongoose');

const router = express.Router();

// In-memory storage for notices
let inMemoryNotices = [
  { _id: 'n1', title: 'Community Meeting', content: 'Monthly community meeting on Saturday at 5 PM in the clubhouse.', createdAt: new Date('2024-01-18') },
  { _id: 'n2', title: 'Water Supply Maintenance', content: 'Water supply will be interrupted on Sunday from 10 AM to 2 PM for maintenance.', createdAt: new Date('2024-01-16') },
  { _id: 'n3', title: 'New Parking Rules', content: 'Please note the new parking guidelines effective from next month.', createdAt: new Date('2024-01-14') }
];

const isMongoConnected = () => mongoose.connection.readyState === 1;

// Middleware to verify JWT
function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token, authorization denied.' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: 'Token is not valid.' });
  }
}

// GET all notices
router.get('/', auth, async (req, res) => {
  try {
    if (isMongoConnected()) {
      const notices = await Notice.find().sort({ createdAt: -1 });
      res.json(notices);
    } else {
      console.log('⚠️  Using in-memory storage for notices (MongoDB not connected)');
      const notices = [...inMemoryNotices].sort((a, b) => b.createdAt - a.createdAt);
      res.json(notices);
    }
  } catch (err) {
    console.error('Get notices error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router; 