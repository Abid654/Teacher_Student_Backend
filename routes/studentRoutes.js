const express = require('express');
const router = express.Router();
const StudentController = require('../controller/studentController');
const authStudentMiddleware = require('../middleware/authStudent');
const cors = require("cors");

router.use(cors());



// Get
router.get('/get', authStudentMiddleware, StudentController.getStudent)

// Signup
router.post('/signup', authStudentMiddleware, StudentController.signUpStudent);

// Login
router.post('/login', StudentController.loginStudent);

// Delete
router.delete('/delete/:email', authStudentMiddleware, StudentController.deleteStudent);

// UPDATE
router.put("/update", authStudentMiddleware, StudentController.updateStudent);


module.exports = router;