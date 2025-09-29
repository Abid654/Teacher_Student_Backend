// //Email
// function validateEmail(req, res, next) {
//     const bodyMail = req.body;

//     // regex for basic email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!bodyMail.email || !emailRegex.test(bodyMail.email)) {
//         return res.status(400).json({
//             success: false,
//             message: "Invalid or missing email address"
//         });
//     }

//     next();
// }

// //Password
// function validatePassword(req, res, next) {
//     const bodyPassword = req.body;

//     // Regex: Minimum 8 chars, at least 1 letter and 1 number
//     const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,14}$/;;

//     if (!bodyPassword.password || !passwordRegex.test(bodyPassword.password)) {
//         return res.status(400).json({
//             success: false,
//             message: "Password must be 8-14 chars, with letters, numbers & special char"
//         });
//     }

//     next(); 
// }


// module.exports = {
//     validateEmail,
//     validatePassword
// }


// const validateEmail = (req, res, next) => {
//     let RequestData = req.body;
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const isValidemail = emailRegex.test(RequestData.email);
//     if (isValidemail) {
//         next();
//     }
//     else {
//         return res.send("Invalid Email")
//     }
// };
// const validatePassword = (req, res, next) => {
//     let RequestData = req.body;
//     const passwordRegex = /^.{8,}$/;
//     if (!RequestData.password || !passwordRegex.test(RequestData.password)) {
//         return res.status(400).send('Password must be at least 8 characters long.');
//     }
//     next();
// }
// module.exports = {validateEmail, validatePassword};


// --------------------------------------------------------------------------------------------------------------

const jwt = require("jsonwebtoken");
const secretKey = "12s$d32fd#stf#@2e";


const authStudentMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {

        return res.status(401).json({ message: 'Authentication token required' });
    }
    jwt.verify(token, secretKey, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid or expired token' });
        }

        req.teacherId = decoded.id;// Attach user data to the request
        next();
    });
};



module.exports =  authStudentMiddleware



