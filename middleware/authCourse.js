const jwt = require("jsonwebtoken");
const SECRET_KEY = "12s$d32fd#s$$552bgf@2e"

const authCourseMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    // console.log("token=======>:", token)
    
    if (!token) {

        return res.status(401).json({ message: 'Authentication token required' });
    }
    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid or expired token' });
        }

        req.studentId = decoded.id;// Attach user data to the request
        // console.log("token=======>:", decoded.id)
        next();
    });
};

module.exports = authCourseMiddleware;