import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../../api';
import Navbar from '../../components/Navbar';
import StatsCard from '../../components/StatsCard';
import '../../App.css';

export default function Analytics() {
    const [overview, setOverview] = useState(null);
    const [statusDistribution, setStatusDistribution] = useState([]);
    const [complaintsTrend, setComplaintsTrend] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        try {
            const [overviewRes, statusRes, trendRes] = await Promise.all([
                api.get('/admin/analytics/overview'),
                api.get('/admin/analytics/status-distribution'),
                api.get('/admin/analytics/complaints-trend'),
            ]);

            setOverview(overviewRes.data);
            setStatusDistribution(statusRes.data.map(item => ({
                name: item._id,
                value: item.count,
            })));
            setComplaintsTrend(trendRes.data.map(item => ({
                date: new Date(item._id).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                complaints: item.count,
            })));
        } catch (err) {
            console.error('Failed to fetch analytics');
        } finally {
            setLoading(false);
        }
    };

    const COLORS = {
        'Open': '#10b981',
        'In Progress': '#f59e0b',
        'Resolved': '#3b82f6',
        'Closed': '#6b7280',
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="container">
                    <div style={{ textAlign: 'center', padding: '4rem 0' }}>Loading analytics...</div>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="container">
                <h2 className="form-title">Analytics Dashboard</h2>

                {/* Overview Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-2xl)' }}>
                    <StatsCard
                        title="Total Complaints"
                        value={overview?.complaints?.total || 0}
                        icon="📋"
                        color="primary"
                    />
                    <StatsCard
                        title="Open Complaints"
                        value={overview?.complaints?.open || 0}
                        icon="🔓"
                        color="success"
                    />
                    <StatsCard
                        title="In Progress"
                        value={overview?.complaints?.inProgress || 0}
                        icon="⏳"
                        color="warning"
                    />
                    <StatsCard
                        title="Resolved"
                        value={overview?.complaints?.resolved || 0}
                        icon="✅"
                        color="primary"
                    />
                </div>

                {/* Charts Row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-2xl)' }}>
                    {/* Status Distribution Pie Chart */}
                    <div className="card">
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 'var(--spacing-lg)', color: 'var(--gray-800)' }}>
                            Complaint Status Distribution
                        </h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={statusDistribution}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {statusDistribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[entry.name] || '#6b7280'} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Complaints Trend Bar Chart */}
                    <div className="card">
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 'var(--spacing-lg)', color: 'var(--gray-800)' }}>
                            Complaints Trend (Last 30 Days)
                        </h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={complaintsTrend}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="complaints" fill="#3b82f6" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Additional Stats */}
                <div className="card">
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 'var(--spacing-lg)', color: 'var(--gray-800)' }}>
                        System Overview
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-lg)' }}>
                        <div>
                            <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)', marginBottom: 'var(--spacing-xs)' }}>
                                Total Users
                            </p>
                            <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--gray-800)', margin: 0 }}>
                                {overview?.users?.total || 0}
                            </p>
                            <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginTop: 'var(--spacing-xs)' }}>
                                {overview?.users?.tenants || 0} Tenants, {overview?.users?.admins || 0} Admins
                            </p>
                        </div>
                        <div>
                            <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)', marginBottom: 'var(--spacing-xs)' }}>
                                Rent Records
                            </p>
                            <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--gray-800)', margin: 0 }}>
                                {overview?.rent?.total || 0}
                            </p>
                            <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginTop: 'var(--spacing-xs)' }}>
                                {overview?.rent?.paid || 0} Paid, {overview?.rent?.unpaid || 0} Unpaid
                            </p>
                        </div>
                        <div>
                            <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)', marginBottom: 'var(--spacing-xs)' }}>
                                Resolution Rate
                            </p>
                            <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--success-600)', margin: 0 }}>
                                {overview?.complaints?.total > 0
                                    ? Math.round((overview.complaints.resolved / overview.complaints.total) * 100)
                                    : 0}%
                            </p>
                            <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginTop: 'var(--spacing-xs)' }}>
                                {overview?.complaints?.resolved || 0} of {overview?.complaints?.total || 0} resolved
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
