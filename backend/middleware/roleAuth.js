const jwt = require('jsonwebtoken');

// Middleware to verify JWT and extract user info
function auth(req, res, next) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'No token, authorization denied.' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch {
        res.status(401).json({ message: 'Token is not valid.' });
    }
}

// Middleware to verify user is admin
function adminOnly(req, res, next) {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Admin access required.' });
    }
    next();
}

// Middleware to verify user is tenant
function tenantOnly(req, res, next) {
    if (req.user.role !== 'tenant') {
        return res.status(403).json({ message: 'Tenant access required.' });
    }
    next();
}

module.exports = { auth, adminOnly, tenantOnly };
