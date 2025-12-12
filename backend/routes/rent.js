const express = require('express');
const jwt = require('jsonwebtoken');
const Rent = require('../models/Rent');
const mongoose = require('mongoose');

const router = express.Router();

// In-memory storage for rent records
let inMemoryRent = [
  { _id: 'r1', user: 'demo', month: 12, year: 2023, amount: 12000, status: 'Paid', paidOn: new Date('2023-12-05') },
  { _id: 'r2', user: 'demo', month: 1, year: 2024, amount: 12000, status: 'Paid', paidOn: new Date('2024-01-03') },
  { _id: 'r3', user: 'demo', month: 2, year: 2024, amount: 12000, status: 'Due', paidOn: null }
];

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

// GET / - fetch rent records for logged-in user, filter by month/year
router.get('/', auth, async (req, res) => {
  try {
    const { month, year } = req.query;

    if (isMongoConnected()) {
      const filter = { user: req.user.id };
      if (month) filter.month = parseInt(month);
      if (year) filter.year = parseInt(year);
      const rentRecords = await Rent.find(filter).sort({ year: -1, month: -1 });
      res.json(rentRecords);
    } else {
      console.log('⚠️  Using in-memory storage for rent (MongoDB not connected)');
      let rentRecords = inMemoryRent.filter(r => r.user === req.user.id || r.user === 'demo');
      if (month) {
        rentRecords = rentRecords.filter(r => r.month === parseInt(month));
      }
      if (year) {
        rentRecords = rentRecords.filter(r => r.year === parseInt(year));
      }
      rentRecords.sort((a, b) => {
        if (b.year !== a.year) return b.year - a.year;
        return b.month - a.month;
      });
      res.json(rentRecords);
    }
  } catch (err) {
    console.error('Get rent error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router; 