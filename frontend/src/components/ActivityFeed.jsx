import React, { useEffect, useState } from 'react';
import api from '../api';
import Timeline from './Timeline';
import '../App.css';

export default function ActivityFeed({ limit = 10, adminView = false }) {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchActivities();
        // Auto-refresh every 30 seconds
        const interval = setInterval(fetchActivities, 30000);
        return () => clearInterval(interval);
    }, [adminView]);

    const fetchActivities = async () => {
        try {
            const endpoint = adminView ? '/activity/admin' : '/activity';
            const res = await api.get(endpoint);
            setActivities(res.data.slice(0, limit));
        } catch (err) {
            console.error('Failed to fetch activities');
        } finally {
            setLoading(false);
        }
    };

    const getActivityIcon = (resource) => {
        switch (resource) {
            case 'complaint': return '📋';
            case 'notice': return '📢';
            case 'rent': return '💰';
            case 'user': return '👤';
            default: return '📌';
        }
    };

    const getActivityColor = (action) => {
        switch (action) {
            case 'created': return 'var(--success-500)';
            case 'updated': return 'var(--warning-500)';
            case 'deleted': return 'var(--error-500)';
            case 'assigned': return 'var(--primary-500)';
            default: return 'var(--gray-500)';
        }
    };

    const formatActivity = (activity) => {
        const icon = getActivityIcon(activity.resource);
        const action = activity.action.charAt(0).toUpperCase() + activity.action.slice(1);

        return {
            title: `${icon} ${action} ${activity.resource}`,
            description: activity.details,
            date: new Date(activity.createdAt).toLocaleString(),
            badge: activity.user?.name,
            color: getActivityColor(activity.action),
        };
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: 'var(--spacing-xl)', color: 'var(--gray-500)' }}>
                Loading activity...
            </div>
        );
    }

    const events = activities.map(formatActivity);

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-lg)' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-800)', margin: 0 }}>
                    Recent Activity
                </h3>
                <button
                    onClick={fetchActivities}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--primary-600)',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                    }}
                >
                    🔄 Refresh
                </button>
            </div>
            <Timeline events={events} />
        </div>
    );
}
