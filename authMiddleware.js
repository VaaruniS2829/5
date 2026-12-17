
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'mySecretKeyVVCE';

function authMiddleware(req, res, next) {

    const authHeader = req.headers['authorization'];

    // Extract JWT token
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            message: 'Access denied. Token missing.'
        });
    }

    try {
        // Verify JWT token
        const decoded = jwt.verify(token, SECRET_KEY);

        // Store decoded user information
        req.user = decoded;

        next();

    } catch (error) {
        res.status(403).json({
            message: 'Invalid or expired token'
        });
    }
}

module.exports = authMiddleware;
