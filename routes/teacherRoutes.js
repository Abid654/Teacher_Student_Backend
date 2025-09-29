const express = require('express');
const router = express.Router();
const teacherController = require('../controller/teacherController');

const cors = require("cors");

router.use(cors());


// Get
router.get('/get', teacherController.getTeacher)

// Signup
router.post('/signup', teacherController.signUpTeacher);

// Login
router.post('/login', teacherController.loginTeacher);

// Delete
router.delete('/delete/:email', teacherController.deleteTeacher);

// UPDATE
router.put("/update", teacherController.updateTeacher);



module.exports = router;
