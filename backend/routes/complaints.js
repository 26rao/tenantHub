const express = require('express');
const jwt = require('jsonwebtoken');
const Complaint = require('../models/Complaint');
const mongoose = require('mongoose');

const router = express.Router();

// In-memory storage for complaints
let inMemoryComplaints = [
  { _id: 'c1', user: 'demo', title: 'Leaking Tap', description: 'The kitchen tap is leaking continuously.', status: 'Open', createdAt: new Date('2024-01-15') },
  { _id: 'c2', user: 'demo', title: 'Noisy Neighbors', description: 'Loud music from apartment 302 every night.', status: 'Closed', createdAt: new Date('2024-01-10') },
  { _id: 'c3', user: 'demo', title: 'Broken Elevator', description: 'Elevator A is not working since yesterday.', status: 'Open', createdAt: new Date('2024-01-20') }
];
let complaintIdCounter = 4;

const isMongoConnected = () => mongoose.connection.readyState === 1;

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

// POST / - submit new complaint
router.post('/', auth, async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) return res.status(400).json({ message: 'All fields required.' });

    if (isMongoConnected()) {
      const complaint = await Complaint.create({
        user: req.user.id,
        title,
        description,
        status: 'Open',
      });

      // Emit real-time event
      if (global.io) {
        global.io.emit('complaint:created', complaint);
      }

      res.json(complaint);
    } else {
      console.log('⚠️  Using in-memory storage for creating complaint (MongoDB not connected)');
      const complaint = {
        _id: `c${complaintIdCounter++}`,
        user: req.user.id,
        title,
        description,
        status: 'Open',
        createdAt: new Date()
      };
      inMemoryComplaints.push(complaint);

      // Emit real-time event
      if (global.io) {
        global.io.emit('complaint:created', complaint);
      }

      res.json(complaint);
    }
  } catch (err) {
    console.error('Create complaint error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
});

// GET / - get all complaints by logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const { status } = req.query;

    if (isMongoConnected()) {
      const filter = { user: req.user.id };
      if (status) filter.status = status;
      const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
      res.json(complaints);
    } else {
      console.log('⚠️  Using in-memory storage for complaints (MongoDB not connected)');
      let complaints = inMemoryComplaints.filter(c => c.user === req.user.id || c.user === 'demo');
      if (status) {
        complaints = complaints.filter(c => c.status === status);
      }
      complaints.sort((a, b) => b.createdAt - a.createdAt);
      res.json(complaints);
    }
  } catch (err) {
    console.error('Get complaints error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
});

// PATCH /:id/status - mark as Closed
router.patch('/:id/status', auth, async (req, res) => {
  try {
    if (isMongoConnected()) {
      const complaint = await Complaint.findOne({ _id: req.params.id, user: req.user.id });
      if (!complaint) return res.status(404).json({ message: 'Complaint not found.' });
      complaint.status = 'Closed';
      await complaint.save();

      // Emit real-time event
      if (global.io) {
        global.io.emit('complaint:updated', complaint);
      }

      res.json(complaint);
    } else {
      console.log('⚠️  Using in-memory storage for updating complaint (MongoDB not connected)');
      const complaint = inMemoryComplaints.find(c => c._id === req.params.id && c.user === req.user.id);
      if (!complaint) return res.status(404).json({ message: 'Complaint not found.' });
      complaint.status = 'Closed';

      // Emit real-time event
      if (global.io) {
        global.io.emit('complaint:updated', complaint);
      }

      res.json(complaint);
    }
  } catch (err) {
    console.error('Update complaint error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
});

// Seed complaints for demo/testing
router.get('/seed', auth, async (req, res) => {
  try {
    const count = await Complaint.countDocuments({ user: req.user.id });
    if (count === 0) {
      await Complaint.create([
        { user: req.user.id, title: 'Leaking Tap', description: 'The kitchen tap is leaking continuously.', status: 'Open' },
        { user: req.user.id, title: 'Noisy Neighbors', description: 'Loud music from apartment 302 every night.', status: 'Closed' },
        { user: req.user.id, title: 'Broken Elevator', description: 'Elevator A is not working since yesterday.', status: 'Open' }
      ]);
      return res.json({ message: 'Seeded complaints.' });
    } else {
      return res.json({ message: 'Complaints already exist.' });
    }
  } catch (err) {
    res.status(500).json({ message: 'Failed to seed complaints.' });
  }
});

module.exports = router; 