import React from 'react';

export default function Timeline({ events }) {
    if (!events || events.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: 'var(--spacing-xl)', color: 'var(--gray-500)' }}>
                No activity yet
            </div>
        );
    }

    return (
        <div style={{ position: 'relative', paddingLeft: 'var(--spacing-xl)' }}>
            {/* Timeline line */}
            <div
                style={{
                    position: 'absolute',
                    left: '0.5rem',
                    top: '0.5rem',
                    bottom: '0.5rem',
                    width: '2px',
                    background: 'var(--gray-200)',
                }}
            />

            {events.map((event, index) => (
                <div
                    key={index}
                    style={{
                        position: 'relative',
                        paddingBottom: index === events.length - 1 ? 0 : 'var(--spacing-lg)',
                    }}
                >
                    {/* Timeline dot */}
                    <div
                        style={{
                            position: 'absolute',
                            left: '-1.125rem',
                            top: '0.25rem',
                            width: '0.75rem',
                            height: '0.75rem',
                            borderRadius: '50%',
                            background: event.color || 'var(--primary-500)',
                            border: '2px solid white',
                            boxShadow: '0 0 0 2px var(--gray-200)',
                        }}
                    />

                    {/* Event content */}
                    <div className="card" style={{ padding: 'var(--spacing-md)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 'var(--spacing-xs)' }}>
                            <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--gray-800)', margin: 0 }}>
                                {event.title}
                            </h4>
                            <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)', whiteSpace: 'nowrap' }}>
                                {event.date}
                            </span>
                        </div>
                        {event.description && (
                            <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)', margin: 0 }}>
                                {event.description}
                            </p>
                        )}
                        {event.badge && (
                            <span
                                style={{
                                    display: 'inline-block',
                                    marginTop: 'var(--spacing-xs)',
                                    padding: '0.25rem 0.625rem',
                                    background: 'var(--gray-100)',
                                    color: 'var(--gray-700)',
                                    borderRadius: '9999px',
                                    fontSize: '0.75rem',
                                    fontWeight: 600,
                                }}
                            >
                                {event.badge}
                            </span>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
