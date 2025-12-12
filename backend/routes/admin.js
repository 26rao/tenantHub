const express = require('express');
const User = require('../models/User');
const Complaint = require('../models/Complaint');
const Notice = require('../models/Notice');
const Rent = require('../models/Rent');
const { auth, adminOnly } = require('../middleware/roleAuth');

const router = express.Router();

// ========================================
// USER MANAGEMENT
// ========================================

// GET /admin/users - List all users
router.get('/users', auth, adminOnly, async (req, res) => {
    try {
        const users = await User.find().select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        console.error('Get users error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// GET /admin/users/:id - Get user details
router.get('/users/:id', auth, adminOnly, async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }
        res.json(user);
    } catch (err) {
        console.error('Get user error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// PATCH /admin/users/:id - Update user
router.patch('/users/:id', auth, adminOnly, async (req, res) => {
    try {
        const { name, email, role, apartment, phone, isActive } = req.body;
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }

        if (name) user.name = name;
        if (email) user.email = email;
        if (role) user.role = role;
        if (apartment !== undefined) user.apartment = apartment;
        if (phone !== undefined) user.phone = phone;
        if (isActive !== undefined) user.isActive = isActive;

        await user.save();

        res.json({ message: 'User updated successfully.', user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
        console.error('Update user error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// DELETE /admin/users/:id - Delete user
router.delete('/users/:id', auth, adminOnly, async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }
        res.json({ message: 'User deleted successfully.' });
    } catch (err) {
        console.error('Delete user error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// ========================================
// COMPLAINT MANAGEMENT
// ========================================

// GET /admin/complaints - View ALL complaints
router.get('/complaints', auth, adminOnly, async (req, res) => {
    try {
        const { status } = req.query;
        const filter = {};
        if (status) filter.status = status;

        const complaints = await Complaint.find(filter)
            .populate('user', 'name email apartment')
            .sort({ createdAt: -1 });

        res.json(complaints);
    } catch (err) {
        console.error('Get all complaints error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// PATCH /admin/complaints/:id - Update any complaint
router.patch('/complaints/:id', auth, adminOnly, async (req, res) => {
    try {
        const { status } = req.body;
        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({ message: 'Complaint not found.' });
        }

        if (status) complaint.status = status;
        await complaint.save();

        // Emit real-time event
        if (global.io) {
            global.io.emit('complaint:updated', complaint);
        }

        res.json(complaint);
    } catch (err) {
        console.error('Update complaint error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// ========================================
// NOTICE MANAGEMENT
// ========================================

// POST /admin/notices - Create new notice
router.post('/notices', auth, adminOnly, async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({ message: 'Title and content are required.' });
        }

        const notice = await Notice.create({ title, content });

        // Emit real-time event
        if (global.io) {
            global.io.emit('notice:created', notice);
        }

        res.json(notice);
    } catch (err) {
        console.error('Create notice error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// PATCH /admin/notices/:id - Update notice
router.patch('/notices/:id', auth, adminOnly, async (req, res) => {
    try {
        const { title, content } = req.body;
        const notice = await Notice.findById(req.params.id);

        if (!notice) {
            return res.status(404).json({ message: 'Notice not found.' });
        }

        if (title) notice.title = title;
        if (content) notice.content = content;
        await notice.save();

        // Emit real-time event
        if (global.io) {
            global.io.emit('notice:updated', notice);
        }

        res.json(notice);
    } catch (err) {
        console.error('Update notice error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// DELETE /admin/notices/:id - Delete notice
router.delete('/notices/:id', auth, adminOnly, async (req, res) => {
    try {
        const notice = await Notice.findByIdAndDelete(req.params.id);
        if (!notice) {
            return res.status(404).json({ message: 'Notice not found.' });
        }

        // Emit real-time event
        if (global.io) {
            global.io.emit('notice:deleted', notice._id);
        }

        res.json({ message: 'Notice deleted successfully.' });
    } catch (err) {
        console.error('Delete notice error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// ========================================
// STATISTICS
// ========================================

// GET /admin/stats - Dashboard statistics
router.get('/stats', auth, adminOnly, async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalTenants = await User.countDocuments({ role: 'tenant' });
        const totalAdmins = await User.countDocuments({ role: 'admin' });
        const totalComplaints = await Complaint.countDocuments();
        const openComplaints = await Complaint.countDocuments({ status: 'Open' });
        const closedComplaints = await Complaint.countDocuments({ status: 'Closed' });
        const totalNotices = await Notice.countDocuments();
        const totalRentRecords = await Rent.countDocuments();

        res.json({
            users: {
                total: totalUsers,
                tenants: totalTenants,
                admins: totalAdmins
            },
            complaints: {
                total: totalComplaints,
                open: openComplaints,
                closed: closedComplaints
            },
            notices: totalNotices,
            rentRecords: totalRentRecords
        });
    } catch (err) {
        console.error('Get stats error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// PATCH /admin/complaints/:id/assign - Assign complaint to admin
router.patch('/complaints/:id/assign', auth, adminOnly, async (req, res) => {
    try {
        const { assignedTo } = req.body;
        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({ message: 'Complaint not found.' });
        }

        complaint.assignedTo = assignedTo;
        complaint.status = 'In Progress';
        await complaint.save();

        // Emit real-time event
        if (global.io) {
            global.io.emit('complaint:assigned', complaint);
        }

        res.json(complaint);
    } catch (err) {
        console.error('Assign complaint error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

// GET /admin/profile - Get admin profile and stats
router.get('/profile', auth, adminOnly, async (req, res) => {
    try {
        const admin = await User.findById(req.user.id).select('-password');

        if (!admin) {
            return res.status(404).json({ message: 'Admin not found.' });
        }

        // Get admin's assigned complaints
        const assignedComplaints = await Complaint.countDocuments({ assignedTo: req.user.id });
        const resolvedComplaints = await Complaint.countDocuments({
            assignedTo: req.user.id,
            status: 'Resolved'
        });

        res.json({
            admin,
            stats: {
                assignedComplaints,
                resolvedComplaints,
                activeComplaints: assignedComplaints - resolvedComplaints
            }
        });
    } catch (err) {
        console.error('Get admin profile error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

module.exports = router;
