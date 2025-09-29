const Course = require("../models/course");
const Student = require("../models/student");

// CREATE Course
// const createCourse = async (req, res) => {
//   try {
//     const { courseName, courseCode, description } = req.body;
//     const studentId = req.studentId; // from auth middleware (student login)

//     if (!studentId) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized. Please login as Student first.",
//       });
//     }

//     if (!courseName || !courseCode || !description) {
//       return res.status(400).json({
//         success: false,
//         message: "Please provide courseName, courseCode and description",
//       });
//     }

//     const newCourse = new Course({
//       courseName,
//       courseCode,
//       description,
//       studentId: studentId,
//     });

// // console.log("Student ID from middleware ====>", studentId);

//     await newCourse.save();

//     return res.status(201).json({
//       success: true,
//       message: "Course created successfully",
//       course: newCourse,
//     });
//   } catch (err) {
//     return res.status(500).json({
//       success: false,
//       message: "Error creating course",
//       error: err.message,
//     });
//   }
// };


const createCourse = async (req, res) => {
  try {
    const { courseName, courseCode, creditHours } = req.body;
    const studentId = req.studentId; // from auth middleware (student login)

    if (!studentId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login as Student first.",
      });
    }

    if (!courseName || !courseCode || !creditHours) {
      return res.status(400).json({
        success: false,
        message: "Please provide courseName, courseCode and creditHours",
      });
    }

    const newCourse = new Course({
      courseName,
      courseCode,
      creditHours,
      studentId,
    });

    await newCourse.save();

    return res.status(201).json({
      success: true,
      message: "Course created successfully",
      course: newCourse,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Error creating course",
      error: err.message,
    });
  }
};


// GET Courses (only logged-in student)
// const getCourse = async (req, res) => {
//   try {
//     const studentId = req.studentId; // middleware se aaya hoga

//     if (!studentId) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized. Please login as Student first.",
//       });
//     }

//     const courses = await Course.find({ studentId });

//     return res.status(200).json({
//       success: true,
//       courses,
//       message: courses.length ? "Courses fetched" : "No courses found",
//     });
//   } catch (err) {
//     return res.status(500).json({
//       success: false,
//       message: "Error fetching courses",
//       error: err.message,
//     });
//   }
// };


// GET Courses with Pagination
const getCourse = async (req, res) => {
 try {
    const studentId = req.studentId;
    const { page = 1, limit = 5, search = "" } = req.query;

    const query = {
      studentId,
      courseName: { $regex: search, $options: "i" }, // search by name
    };

    const total = await Course.countDocuments(query);
    const courses = await Course.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    return res.status(200).json({
      success: true,
      courses,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


// UPDATE Course
const updateCourse = async (req, res) => {
  try {
    const { courseName } = req.params;
    const { newCourseName, courseCode, description } = req.body;
    const studentId = req.studentId;

    if (!studentId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login as Student first.",
      });
    }

    const updatedCourse = await Course.findOneAndUpdate(
      { courseName, studentId },
      { courseName: newCourseName || courseName, courseCode, description },
      { new: true }
    );

    if (!updatedCourse) {
      return res
        .status(404)
        .json({ success: false, message: "Course not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Course updated successfully",
      course: updatedCourse,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Error updating course",
      error: err.message,
    });
  }
};

// DELETE Course
const deleteCourse = async (req, res) => {
  try {
    const { courseName } = req.params;
    const studentId = req.studentId;

    if (!studentId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login as Student first.",
      });
    }

    if (!courseName) {
      return res
        .status(400)
        .json({ success: false, message: "Course name is required" });
    }

    const deletedCourse = await Course.findOneAndDelete({
      courseName,
      studentId,
    });

    if (!deletedCourse) {
      return res
        .status(404)
        .json({ success: false, message: "Course not found" });
    }

    return res.status(200).json({
      success: true,
      message: `Course "${courseName}" deleted successfully`,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Error deleting course",
      error: err.message,
    });
  }
};

module.exports = {
  createCourse,
  getCourse,
  updateCourse,
  deleteCourse,
};
