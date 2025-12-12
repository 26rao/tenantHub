import React from 'react';

export default function StatusBadge({ status, priority }) {
    const getStatusColor = () => {
        switch (status) {
            case 'Open':
                return { bg: 'var(--success-50)', color: 'var(--success-700)', border: 'var(--success-200)' };
            case 'In Progress':
                return { bg: 'var(--warning-50)', color: 'var(--warning-700)', border: 'var(--warning-200)' };
            case 'Resolved':
                return { bg: 'var(--primary-50)', color: 'var(--primary-700)', border: 'var(--primary-200)' };
            case 'Closed':
                return { bg: 'var(--gray-100)', color: 'var(--gray-600)', border: 'var(--gray-300)' };
            case 'Paid':
                return { bg: 'var(--success-50)', color: 'var(--success-700)', border: 'var(--success-200)' };
            case 'Unpaid':
                return { bg: 'var(--warning-50)', color: 'var(--warning-700)', border: 'var(--warning-200)' };
            case 'Overdue':
                return { bg: 'var(--error-50)', color: 'var(--error-700)', border: 'var(--error-200)' };
            default:
                return { bg: 'var(--gray-100)', color: 'var(--gray-600)', border: 'var(--gray-300)' };
        }
    };

    const getPriorityColor = () => {
        switch (priority) {
            case 'High':
                return { bg: 'var(--error-50)', color: 'var(--error-700)', border: 'var(--error-200)' };
            case 'Medium':
                return { bg: 'var(--warning-50)', color: 'var(--warning-700)', border: 'var(--warning-200)' };
            case 'Low':
                return { bg: 'var(--gray-100)', color: 'var(--gray-600)', border: 'var(--gray-300)' };
            default:
                return null;
        }
    };

    const statusColors = getStatusColor();
    const priorityColors = priority ? getPriorityColor() : null;

    return (
        <div style={{ display: 'flex', gap: 'var(--spacing-sm)', alignItems: 'center' }}>
            <span
                className="badge"
                style={{
                    background: statusColors.bg,
                    color: statusColors.color,
                    border: `1px solid ${statusColors.border}`,
                    padding: '0.375rem 0.875rem',
                    borderRadius: '9999px',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    letterSpacing: '0.025em',
                    textTransform: 'uppercase',
                }}
            >
                {status}
            </span>
            {priority && (
                <span
                    className="badge"
                    style={{
                        background: priorityColors.bg,
                        color: priorityColors.color,
                        border: `1px solid ${priorityColors.border}`,
                        padding: '0.25rem 0.625rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                    }}
                >
                    {priority}
                </span>
            )}
        </div>
    );
}
