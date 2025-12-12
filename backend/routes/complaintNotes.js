const express = require('express');
const Complaint = require('../models/Complaint');
const { auth } = require('../middleware/roleAuth');

const router = express.Router();

// POST /complaints/:id/notes - Add note to complaint
router.post('/:id/notes', auth, async (req, res) => {
    try {
        const { text } = req.body;

        if (!text) {
            return res.status(400).json({ message: 'Note text is required.' });
        }

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({ message: 'Complaint not found.' });
        }

        // Check if user owns the complaint or is admin
        if (complaint.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized.' });
        }

        complaint.notes.push({
            text,
            addedBy: req.user.id,
            createdAt: new Date()
        });

        await complaint.save();

        // Populate the note with user info
        await complaint.populate('notes.addedBy', 'name email');

        // Emit real-time event
        if (global.io) {
            global.io.emit('complaint:note_added', {
                complaintId: complaint._id,
                note: complaint.notes[complaint.notes.length - 1]
            });
        }

        res.json(complaint);
    } catch (err) {
        console.error('Add note error:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

module.exports = router;
