const express = require('express');
const Complaint = require('../models/Complaint');
const Rent = require('../models/Rent');
const User = require('../models/User');
const { auth, adminOnly } = require('../middleware/roleAuth');

const router = express.Router();

// GET /admin/analytics/overview - Dashboard overview
router.get('/overview', auth, adminOnly, async (req, res) => {
    try {
        const totalComplaints = await Complaint.countDocuments();
        const openComplaints = await Complaint.countDocuments({ status: 'Open' });
        const inProgressComplaints = await Complaint.countDocuments({ status: 'In Progress' });
        const resolvedComplaints = await Complaint.countDocuments({ status: 'Resolved' });
        const closedComplaints = await Complaint.countDocuments({ status: 'Closed' });

        const totalRent = await Rent.countDocuments();
        const paidRent = await Rent.countDocuments({ status: 'Paid' });
        const unpaidRent = await Rent.countDocuments({ status: 'Unpaid' });

        const totalUsers = await User.countDocuments();
        const tenants = await User.countDocuments({ role: 'tenant' });
        const admins = await User.countDocuments({ role: 'admin' });

        res.json({
            complaints: {
                total: totalComplaints,
                open: openComplaints,
                inProgress: inProgressComplaints,
                resolved: resolvedComplaints,
                closed: closedComplaints,
            },
            rent: {
                total: totalRent,
                paid: paidRent,
                unpaid: unpaidRent,
            },
            users: {
                total: totalUsers,
                tenants,
                admins,
            },
        });
    } catch (err) {
        console.error('Get analytics overview error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// GET /admin/analytics/complaints-trend - Complaint trends over time
router.get('/complaints-trend', auth, adminOnly, async (req, res) => {
    try {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const complaints = await Complaint.aggregate([
            {
                $match: {
                    createdAt: { $gte: thirtyDaysAgo }
                }
            },
            {
                $group: {
                    _id: {
                        $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
                    },
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { _id: 1 }
            }
        ]);

        res.json(complaints);
    } catch (err) {
        console.error('Get complaints trend error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// GET /admin/analytics/status-distribution - Complaint status distribution
router.get('/status-distribution', auth, adminOnly, async (req, res) => {
    try {
        const distribution = await Complaint.aggregate([
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 }
                }
            }
        ]);

        res.json(distribution);
    } catch (err) {
        console.error('Get status distribution error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

module.exports = router;
