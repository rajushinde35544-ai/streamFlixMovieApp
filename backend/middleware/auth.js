const jwt = require('jsonwebtoken');

// this middleware protects routes - only logged in users can pass through
const protectAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: "No token. Please login first"
            });
        }

        // header looks like: "Bearer <token>", so we split and take the token part
        const token = authHeader.split(" ")[1];

        // verify token using the secret key
        const decoded = jwt.verify(token, process.env.SECRET_KEY);

        // attach decoded data (email) to req so controller can use it
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

module.exports = { protectAuth };
