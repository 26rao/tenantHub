const express = require('express');
const Activity = require('../models/Activity');
const { auth, adminOnly } = require('../middleware/roleAuth');

const router = express.Router();

// GET /activity - Get recent activity (user's own)
router.get('/', auth, async (req, res) => {
    try {
        const activities = await Activity.find({ user: req.user.id })
            .populate('user', 'name email')
            .sort({ createdAt: -1 })
            .limit(20);
        res.json(activities);
    } catch (err) {
        console.error('Get activity error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// GET /admin/activity - Get all activity (admin only)
router.get('/admin', auth, adminOnly, async (req, res) => {
    try {
        const activities = await Activity.find()
            .populate('user', 'name email')
            .sort({ createdAt: -1 })
            .limit(50);
        res.json(activities);
    } catch (err) {
        console.error('Get all activity error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// Helper function to log activity
async function logActivity(userId, action, resource, resourceId, details) {
    try {
        await Activity.create({
            user: userId,
            action,
            resource,
            resourceId,
            details,
        });
    } catch (err) {
        console.error('Log activity error:', err);
    }
}

module.exports = router;
module.exports.logActivity = logActivity;
