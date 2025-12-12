import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import NotificationCenter from './NotificationCenter';
import '../App.css';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => localStorage.getItem('darkMode') === 'true');
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch {
      return null;
    }
  });
  const [role, setRole] = useState(() => localStorage.getItem('role'));

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', dark);
  }, [dark]);

  useEffect(() => {
    setUser(() => {
      try {
        return JSON.parse(localStorage.getItem('user'));
      } catch {
        return null;
      }
    });
    setRole(localStorage.getItem('role'));
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    setUser(null);
    setRole(null);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-600)' }}>
          TenantHub {role === 'admin' && <span style={{ fontSize: '0.875rem', color: 'var(--gray-500)' }}>Admin</span>}
        </h2>
        {user && (
          <div className="navbar-links">
            {role === 'admin' ? (
              <>
                <Link to="/admin/dashboard" className={`navbar-link${location.pathname === '/admin/dashboard' ? ' active' : ''}`}>Dashboard</Link>
                <Link to="/admin/users" className={`navbar-link${location.pathname === '/admin/users' ? ' active' : ''}`}>Users</Link>
                <Link to="/admin/complaints" className={`navbar-link${location.pathname === '/admin/complaints' ? ' active' : ''}`}>Complaints</Link>
                <Link to="/admin/notices" className={`navbar-link${location.pathname === '/admin/notices' ? ' active' : ''}`}>Notices</Link>
              </>
            ) : (
              <>
                <Link to="/dashboard" className={`navbar-link${location.pathname === '/dashboard' ? ' active' : ''}`}>Dashboard</Link>
                <Link to="/notices" className={`navbar-link${location.pathname === '/notices' ? ' active' : ''}`}>Notices</Link>
                <Link to="/complaints" className={`navbar-link${location.pathname === '/complaints' ? ' active' : ''}`}>Complaints</Link>
                <Link to="/rent" className={`navbar-link${location.pathname === '/rent' ? ' active' : ''}`}>Rent</Link>
                <Link to="/profile" className={`navbar-link${location.pathname === '/profile' ? ' active' : ''}`}>Profile</Link>
              </>
            )}
            <NotificationCenter />
            <button
              className="navbar-link"
              style={{ fontSize: 20, padding: '0.7rem 1.2rem', background: 'none', border: 'none', cursor: 'pointer' }}
              onClick={() => setDark(d => !d)}
              title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {dark ? '🌙' : '☀️'}
            </button>
            <span className="navbar-user" style={{ marginLeft: 12, marginRight: 8, fontWeight: 600, color: '#2563eb' }}>{user.name}</span>
            <button className="btn" style={{ width: 'auto', padding: '0.5em 1.5em', marginLeft: 8 }} onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}