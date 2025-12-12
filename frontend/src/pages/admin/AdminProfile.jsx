import React, { useEffect, useState } from 'react';
import api from '../../api';
import Navbar from '../../components/Navbar';
import Toast from '../../components/Toast';
import StatsCard from '../../components/StatsCard';
import '../../App.css';

export default function AdminProfile() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await api.get('/admin/profile');
            setProfile(res.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load profile');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="container">
                    <div style={{ textAlign: 'center', padding: '4rem 0' }}>Loading profile...</div>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="container">
                <h2 className="form-title">Admin Profile</h2>

                {/* Profile Info */}
                <div className="card" style={{ marginBottom: 'var(--spacing-2xl)' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 'var(--spacing-lg)', color: 'var(--gray-800)' }}>
                        Profile Information
                    </h3>
                    <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
                        <div>
                            <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--gray-600)', display: 'block', marginBottom: 'var(--spacing-xs)' }}>
                                Name
                            </label>
                            <p style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--gray-800)', margin: 0 }}>
                                {profile?.admin?.name}
                            </p>
                        </div>
                        <div>
                            <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--gray-600)', display: 'block', marginBottom: 'var(--spacing-xs)' }}>
                                Email
                            </label>
                            <p style={{ fontSize: '1.125rem', color: 'var(--gray-700)', margin: 0 }}>
                                {profile?.admin?.email}
                            </p>
                        </div>
                        <div>
                            <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--gray-600)', display: 'block', marginBottom: 'var(--spacing-xs)' }}>
                                Role
                            </label>
                            <span className="badge closed" style={{ fontSize: '0.875rem', textTransform: 'uppercase' }}>
                                {profile?.admin?.role}
                            </span>
                        </div>
                        {profile?.admin?.apartment && (
                            <div>
                                <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--gray-600)', display: 'block', marginBottom: 'var(--spacing-xs)' }}>
                                    Apartment
                                </label>
                                <p style={{ fontSize: '1.125rem', color: 'var(--gray-700)', margin: 0 }}>
                                    {profile?.admin?.apartment}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Statistics */}
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 'var(--spacing-lg)', color: 'var(--gray-800)' }}>
                    My Statistics
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-lg)' }}>
                    <StatsCard
                        title="Assigned Complaints"
                        value={profile?.stats?.assignedComplaints || 0}
                        icon="📋"
                        color="primary"
                    />
                    <StatsCard
                        title="Resolved Complaints"
                        value={profile?.stats?.resolvedComplaints || 0}
                        icon="✅"
                        color="success"
                    />
                    <StatsCard
                        title="Active Complaints"
                        value={profile?.stats?.activeComplaints || 0}
                        icon="⏳"
                        color="warning"
                    />
                </div>

                <Toast message={error} type="error" onClose={() => setError('')} />
            </div>
        </>
    );
}
