import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';
import Navbar from '../../components/Navbar';
import Toast from '../../components/Toast';
import '../../App.css';

export default function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await api.get('/admin/stats');
            setStats(res.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load statistics');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="container">
                    <div style={{ textAlign: 'center', padding: '4rem 0', fontSize: '1.2rem', color: 'var(--gray-500)' }}>
                        Loading dashboard...
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="container">
                <h2 className="form-title">Admin Dashboard</h2>

                {/* Statistics Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-2xl)' }}>
                    <div className="card" style={{ background: 'linear-gradient(135deg, var(--primary-50) 0%, white 100%)' }}>
                        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--gray-600)', textTransform: 'uppercase', marginBottom: 'var(--spacing-sm)' }}>Total Users</h3>
                        <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-600)', margin: 0 }}>{stats?.users?.total || 0}</p>
                        <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginTop: 'var(--spacing-sm)' }}>
                            {stats?.users?.tenants || 0} Tenants · {stats?.users?.admins || 0} Admins
                        </p>
                    </div>

                    <div className="card" style={{ background: 'linear-gradient(135deg, var(--success-50) 0%, white 100%)' }}>
                        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--gray-600)', textTransform: 'uppercase', marginBottom: 'var(--spacing-sm)' }}>Complaints</h3>
                        <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--success-600)', margin: 0 }}>{stats?.complaints?.total || 0}</p>
                        <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginTop: 'var(--spacing-sm)' }}>
                            {stats?.complaints?.open || 0} Open · {stats?.complaints?.closed || 0} Closed
                        </p>
                    </div>

                    <div className="card" style={{ background: 'linear-gradient(135deg, var(--warning-50) 0%, white 100%)' }}>
                        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--gray-600)', textTransform: 'uppercase', marginBottom: 'var(--spacing-sm)' }}>Notices</h3>
                        <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--warning-600)', margin: 0 }}>{stats?.notices || 0}</p>
                        <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginTop: 'var(--spacing-sm)' }}>Published</p>
                    </div>

                    <div className="card" style={{ background: 'linear-gradient(135deg, var(--gray-100) 0%, white 100%)' }}>
                        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--gray-600)', textTransform: 'uppercase', marginBottom: 'var(--spacing-sm)' }}>Rent Records</h3>
                        <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--gray-700)', margin: 0 }}>{stats?.rentRecords || 0}</p>
                        <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginTop: 'var(--spacing-sm)' }}>Total</p>
                    </div>
                </div>

                {/* Quick Actions */}
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 'var(--spacing-lg)', color: 'var(--gray-800)' }}>Quick Actions</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-lg)' }}>
                    <button className="card dashboard-card" onClick={() => navigate('/admin/users')} style={{ cursor: 'pointer', border: 'none', textAlign: 'center', padding: 'var(--spacing-xl)' }}>
                        <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-sm)' }}>👥</div>
                        <h4 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--gray-800)', margin: 0 }}>Manage Users</h4>
                        <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginTop: 'var(--spacing-xs)' }}>View and edit all users</p>
                    </button>

                    <button className="card dashboard-card" onClick={() => navigate('/admin/complaints')} style={{ cursor: 'pointer', border: 'none', textAlign: 'center', padding: 'var(--spacing-xl)' }}>
                        <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-sm)' }}>📋</div>
                        <h4 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--gray-800)', margin: 0 }}>All Complaints</h4>
                        <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginTop: 'var(--spacing-xs)' }}>Oversee all complaints</p>
                    </button>

                    <button className="card dashboard-card" onClick={() => navigate('/admin/notices')} style={{ cursor: 'pointer', border: 'none', textAlign: 'center', padding: 'var(--spacing-xl)' }}>
                        <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-sm)' }}>📢</div>
                        <h4 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--gray-800)', margin: 0 }}>Manage Notices</h4>
                        <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginTop: 'var(--spacing-xs)' }}>Create and edit notices</p>
                    </button>
                </div>

                <Toast message={error} type="error" onClose={() => setError('')} />
            </div>
        </>
    );
}
