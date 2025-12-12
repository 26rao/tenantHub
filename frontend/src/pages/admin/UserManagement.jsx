import React, { useEffect, useState } from 'react';
import api from '../../api';
import Navbar from '../../components/Navbar';
import Toast from '../../components/Toast';
import '../../App.css';

export default function UserManagement() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await api.get('/admin/users');
            setUsers(res.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load users');
        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;

        try {
            await api.delete(`/admin/users/${id}`);
            setSuccess('User deleted successfully');
            fetchUsers();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete user');
        }
    };

    return (
        <>
            <Navbar />
            <div className="container">
                <h2 className="form-title">User Management</h2>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '4rem 0' }}>Loading users...</div>
                ) : users.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--gray-500)' }}>No users found</div>
                ) : (
                    <div className="card">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Apartment</th>
                                    <th>Phone</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(user => (
                                    <tr key={user._id}>
                                        <td style={{ fontWeight: 600 }}>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            <span className={`badge ${user.role === 'admin' ? 'closed' : 'open'}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td>{user.apartment || '-'}</td>
                                        <td>{user.phone || '-'}</td>
                                        <td>
                                            <button
                                                onClick={() => deleteUser(user._id)}
                                                style={{
                                                    padding: '0.5rem 1rem',
                                                    background: 'var(--error-500)',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: 'var(--radius-md)',
                                                    cursor: 'pointer',
                                                    fontSize: '0.875rem',
                                                    fontWeight: 600
                                                }}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <Toast message={error} type="error" onClose={() => setError('')} />
                <Toast message={success} type="success" onClose={() => setSuccess('')} />
            </div>
        </>
    );
}
