import React from 'react';

export default function StatsCard({ title, value, trend, icon, color = 'primary' }) {
    const getColorScheme = () => {
        switch (color) {
            case 'success':
                return { bg: 'var(--success-50)', text: 'var(--success-700)' };
            case 'warning':
                return { bg: 'var(--warning-50)', text: 'var(--warning-700)' };
            case 'error':
                return { bg: 'var(--error-50)', text: 'var(--error-700)' };
            default:
                return { bg: 'var(--primary-50)', text: 'var(--primary-600)' };
        }
    };

    const colors = getColorScheme();

    return (
        <div
            className="card"
            style={{
                background: `linear-gradient(135deg, ${colors.bg} 0%, white 100%)`,
                padding: 'var(--spacing-xl)',
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 'var(--spacing-md)' }}>
                <h3
                    style={{
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        color: 'var(--gray-600)',
                        textTransform: 'uppercase',
                        margin: 0,
                        letterSpacing: '0.05em',
                    }}
                >
                    {title}
                </h3>
                {icon && <span style={{ fontSize: '1.5rem' }}>{icon}</span>}
            </div>
            <p
                style={{
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    color: colors.text,
                    margin: 0,
                    lineHeight: 1,
                }}
            >
                {value}
            </p>
            {trend && (
                <p
                    style={{
                        fontSize: '0.875rem',
                        color: trend.startsWith('+') ? 'var(--success-600)' : 'var(--error-600)',
                        marginTop: 'var(--spacing-sm)',
                        fontWeight: 600,
                    }}
                >
                    {trend}
                </p>
            )}
        </div>
    );
}
