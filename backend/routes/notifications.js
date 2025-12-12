const express = require('express');
const Notification = require('../models/Notification');
const { auth } = require('../middleware/roleAuth');

const router = express.Router();

// GET /notifications - Get user notifications
router.get('/', auth, async (req, res) => {
    try {
        const notifications = await Notification.find({ user: req.user.id })
            .sort({ createdAt: -1 })
            .limit(50);
        res.json(notifications);
    } catch (err) {
        console.error('Get notifications error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// GET /notifications/unread-count - Get unread count
router.get('/unread-count', auth, async (req, res) => {
    try {
        const count = await Notification.countDocuments({
            user: req.user.id,
            read: false
        });
        res.json({ count });
    } catch (err) {
        console.error('Get unread count error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// PATCH /notifications/:id/read - Mark as read
router.patch('/:id/read', auth, async (req, res) => {
    try {
        const notification = await Notification.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { read: true },
            { new: true }
        );

        if (!notification) {
            return res.status(404).json({ message: 'Notification not found.' });
        }

        res.json(notification);
    } catch (err) {
        console.error('Mark as read error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// PATCH /notifications/read-all - Mark all as read
router.patch('/read-all', auth, async (req, res) => {
    try {
        await Notification.updateMany(
            { user: req.user.id, read: false },
            { read: true }
        );
        res.json({ message: 'All notifications marked as read.' });
    } catch (err) {
        console.error('Mark all as read error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// Helper function to create notification
async function createNotification(userId, type, title, message, link = null) {
    try {
        const notification = await Notification.create({
            user: userId,
            type,
            title,
            message,
            link,
        });

        // Emit real-time event
        if (global.io) {
            global.io.to(userId.toString()).emit('notification:new', notification);
        }

        return notification;
    } catch (err) {
        console.error('Create notification error:', err);
    }
}

module.exports = router;
module.exports.createNotification = createNotification;
