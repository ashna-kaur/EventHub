// Controllo ruoli // src/middlewares/roleMiddleware.js

// Restrict access to a list of permitted roles
const restrictTo = (...roles) => {
    return (req, res, next) => {
        // req.user is guaranteed to be present by the 'protect' middleware
        if (!roles.includes(req.user.role)) {
            // 403 Forbidden is the correct status code for insufficient permissions
            return res.status(403).json({ 
                message: `Forbidden: Access restricted to roles: ${roles.join(', ')}` 
            }); 
        }
        next();
    };
};

module.exports = { restrictTo };