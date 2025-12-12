import React, { useEffect, useState } from 'react';
import api from '../../api';
import Navbar from '../../components/Navbar';
import Toast from '../../components/Toast';
import { socket, connectSocket } from '../../socket';
import '../../App.css';

export default function NoticeManagement() {
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ title: '', content: '' });

    useEffect(() => {
        fetchNotices();
        connectSocket();

        socket.on('notice:created', (newNotice) => {
            setNotices(prev => [newNotice, ...prev]);
            setSuccess('New notice created!');
        });

        return () => {
            socket.off('notice:created');
        };
    }, []);

    const fetchNotices = async () => {
        try {
            const res = await api.get('/notices');
            setNotices(res.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load notices');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/notices', form);
            setSuccess('Notice created successfully!');
            setForm({ title: '', content: '' });
            setShowForm(false);
            fetchNotices();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create notice');
        }
    };

    const deleteNotice = async (id) => {
        if (!window.confirm('Are you sure you want to delete this notice?')) return;

        try {
            await api.delete(`/admin/notices/${id}`);
            setSuccess('Notice deleted successfully');
            fetchNotices();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete notice');
        }
    };

    return (
        <>
            <Navbar />
            <div className="container">
                <h2 className="form-title">Notice Management</h2>

                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn"
                    style={{ marginBottom: 'var(--spacing-xl)', maxWidth: 300 }}
                >
                    {showForm ? 'Cancel' : '+ Create New Notice'}
                </button>

                {showForm && (
                    <div className="card" style={{ marginBottom: 'var(--spacing-xl)' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 'var(--spacing-lg)' }}>New Notice</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Title</label>
                                <input
                                    type="text"
                                    value={form.title}
                                    onChange={e => setForm({ ...form, title: e.target.value })}
                                    className="form-input"
                                    required
                                    placeholder="Notice title"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Content</label>
                                <textarea
                                    value={form.content}
                                    onChange={e => setForm({ ...form, content: e.target.value })}
                                    className="form-textarea"
                                    required
                                    placeholder="Notice content..."
                                    style={{ minHeight: 150 }}
                                />
                            </div>

                            <button type="submit" className="btn">Publish Notice</button>
                        </form>
                    </div>
                )}

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '4rem 0' }}>Loading notices...</div>
                ) : notices.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--gray-500)' }}>No notices found</div>
                ) : (
                    <div style={{ display: 'grid', gap: 'var(--spacing-lg)' }}>
                        {notices.map(notice => (
                            <div key={notice._id} className="card">
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-800)', marginBottom: 'var(--spacing-sm)' }}>
                                    {notice.title}
                                </h3>
                                <p style={{ color: 'var(--gray-600)', marginBottom: 'var(--spacing-md)', whiteSpace: 'pre-line' }}>
                                    {notice.content}
                                </p>
                                <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginBottom: 'var(--spacing-md)' }}>
                                    {new Date(notice.createdAt).toLocaleDateString()}
                                </p>
                                <button
                                    onClick={() => deleteNotice(notice._id)}
                                    style={{
                                        padding: '0.5rem 1.5rem',
                                        background: 'var(--error-500)',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: 'var(--radius-md)',
                                        cursor: 'pointer',
                                        fontWeight: 600
                                    }}
                                >
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                <Toast message={error} type="error" onClose={() => setError('')} />
                <Toast message={success} type="success" onClose={() => setSuccess('')} />
            </div>
        </>
    );
}
