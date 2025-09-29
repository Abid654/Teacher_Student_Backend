const express = require('express');
const CourseController = require('../controller/courseController');
const authCourseMiddleware = require('../middleware/authCourse');
const courseRouter = express.Router();
const cors = require("cors");

courseRouter.use(cors());

// Get
courseRouter.get('/get', authCourseMiddleware, CourseController.getCourse )

// Create
courseRouter.post('/create', authCourseMiddleware, CourseController.createCourse );

// Delete
courseRouter.delete('/delete/:courseName', authCourseMiddleware, CourseController.deleteCourse );

// UPDATE
courseRouter.put("/update/:courseName", authCourseMiddleware, CourseController.updateCourse );


module.exports = courseRouter;