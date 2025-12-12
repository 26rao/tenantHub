import React, { useEffect, useState } from 'react';
import api from '../../api';
import Navbar from '../../components/Navbar';
import Toast from '../../components/Toast';
import StatusBadge from '../../components/StatusBadge';
import { socket, connectSocket } from '../../socket';
import '../../App.css';

export default function AdminComplaints() {
    const [complaints, setComplaints] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [filter, setFilter] = useState('');
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [noteText, setNoteText] = useState('');

    useEffect(() => {
        fetchComplaints();
        fetchUsers();
        connectSocket();

        socket.on('complaint:created', (newComplaint) => {
            setComplaints(prev => [newComplaint, ...prev]);
        });

        socket.on('complaint:updated', (updatedComplaint) => {
            setComplaints(prev => prev.map(c =>
                c._id === updatedComplaint._id ? updatedComplaint : c
            ));
        });

        socket.on('complaint:assigned', (assignedComplaint) => {
            setComplaints(prev => prev.map(c =>
                c._id === assignedComplaint._id ? assignedComplaint : c
            ));
            setSuccess('Complaint assigned successfully');
        });

        return () => {
            socket.off('complaint:created');
            socket.off('complaint:updated');
            socket.off('complaint:assigned');
        };
    }, [filter]);

    const fetchComplaints = async () => {
        try {
            const res = await api.get(`/admin/complaints${filter ? `?status=${filter}` : ''}`);
            setComplaints(res.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load complaints');
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const res = await api.get('/admin/users');
            setUsers(res.data.filter(u => u.role === 'admin'));
        } catch (err) {
            console.error('Failed to load users');
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await api.patch(`/admin/complaints/${id}`, { status });
            setSuccess(`Complaint marked as ${status}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update complaint');
        }
    };

    const assignComplaint = async (id, assignedTo) => {
        try {
            await api.patch(`/admin/complaints/${id}/assign`, { assignedTo });
            setSuccess('Complaint assigned successfully');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to assign complaint');
        }
    };

    const addNote = async () => {
        if (!noteText.trim()) return;

        try {
            await api.post(`/complaints/${selectedComplaint}/notes`, { text: noteText });
            setSuccess('Note added successfully');
            setNoteText('');
            setSelectedComplaint(null);
            fetchComplaints();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add note');
        }
    };

    return (
        <>
            <Navbar />
            <div className="container">
                <h2 className="form-title">All Complaints</h2>

                <div style={{ marginBottom: 'var(--spacing-lg)', display: 'flex', justifyContent: 'flex-end' }}>
                    <select
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                        className="form-select"
                        style={{ maxWidth: 200 }}
                    >
                        <option value="">All Status</option>
                        <option value="Open">Open</option>
                        <option value="Closed">Closed</option>
                    </select>
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '4rem 0' }}>Loading complaints...</div>
                ) : complaints.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--gray-500)' }}>No complaints found</div>
                ) : (
                    <div style={{ display: 'grid', gap: 'var(--spacing-lg)' }}>
                        {complaints.map(complaint => (
                            <div key={complaint._id} className="card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 'var(--spacing-md)' }}>
                                    <div>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-800)', margin: 0 }}>
                                            {complaint.title}
                                        </h3>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginTop: 'var(--spacing-xs)' }}>
                                            By: {complaint.user?.name || 'Unknown'} ({complaint.user?.apartment || 'N/A'})
                                        </p>
                                        {complaint.category && (
                                            <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)', marginTop: 'var(--spacing-xs)' }}>
                                                📁 {complaint.category}
                                            </p>
                                        )}
                                    </div>
                                    <StatusBadge status={complaint.status} priority={complaint.priority} />
                                </div>

                                <p style={{ color: 'var(--gray-600)', marginBottom: 'var(--spacing-md)' }}>
                                    {complaint.description}
                                </p>

                                {/* Assignment Section */}
                                <div style={{ marginBottom: 'var(--spacing-md)' }}>
                                    <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--gray-600)', display: 'block', marginBottom: 'var(--spacing-xs)' }}>
                                        Assign to:
                                    </label>
                                    <select
                                        value={complaint.assignedTo || ''}
                                        onChange={(e) => assignComplaint(complaint._id, e.target.value)}
                                        className="form-select"
                                        style={{ maxWidth: 300 }}
                                    >
                                        <option value="">Unassigned</option>
                                        {users.map(user => (
                                            <option key={user._id} value={user._id}>
                                                {user.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div style={{ display: 'flex', gap: 'var(--spacing-sm)', flexWrap: 'wrap' }}>
                                    {complaint.status !== 'Closed' && complaint.status !== 'Resolved' && (
                                        <>
                                            <button
                                                onClick={() => updateStatus(complaint._id, 'In Progress')}
                                                className="btn"
                                                style={{ width: 'auto', padding: '0.5rem 1rem', background: 'var(--warning-500)' }}
                                            >
                                                In Progress
                                            </button>
                                            <button
                                                onClick={() => updateStatus(complaint._id, 'Resolved')}
                                                className="btn"
                                                style={{ width: 'auto', padding: '0.5rem 1rem', background: 'var(--primary-500)' }}
                                            >
                                                Resolved
                                            </button>
                                            <button
                                                onClick={() => updateStatus(complaint._id, 'Closed')}
                                                className="btn"
                                                style={{ width: 'auto', padding: '0.5rem 1rem' }}
                                            >
                                                Close
                                            </button>
                                        </>
                                    )}
                                    <button
                                        onClick={() => setSelectedComplaint(complaint._id)}
                                        className="btn"
                                        style={{ width: 'auto', padding: '0.5rem 1rem', background: 'var(--gray-600)' }}
                                    >
                                        💬 Add Note
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Notes Modal */}
                {selectedComplaint && (
                    <div className="modal-overlay" onClick={() => setSelectedComplaint(null)}>
                        <div className="modal-card" onClick={e => e.stopPropagation()} style={{ maxWidth: 500 }}>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 'var(--spacing-lg)', color: 'var(--gray-800)' }}>
                                Add Note
                            </h3>
                            <div className="form-group">
                                <label className="form-label">Note</label>
                                <textarea
                                    value={noteText}
                                    onChange={e => setNoteText(e.target.value)}
                                    className="form-textarea"
                                    placeholder="Add your note here..."
                                    style={{ minHeight: 120 }}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                                <button onClick={addNote} className="btn" style={{ flex: 1 }}>
                                    Add Note
                                </button>
                                <button onClick={() => setSelectedComplaint(null)} className="btn" style={{ flex: 1, background: 'var(--gray-500)' }}>
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <Toast message={error} type="error" onClose={() => setError('')} />
                <Toast message={success} type="success" onClose={() => setSuccess('')} />
            </div>
        </>
    );
}
