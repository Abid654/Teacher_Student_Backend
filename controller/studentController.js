// const mongoose = require("mongoose");
// const Student = require("../models/student");
// const nodemailer = require("nodemailer");
// const generator = require('generate-password');
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");


// // GET students
// const getStudent = async (req, res) => {
//   try {
//     const teacherId = req.teacherId;
//     if (!teacherId) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized. Please login as Teacher first.",
//       });
//     }

//     const students = await Student.find({ teacherId }).populate(
//       "teacherId",
//       "name email"
//     );

//     return res.status(200).json({
//       success: true,
//       students,
//       message: students.length ? "Students fetched" : "No students found",
//     });
//   } catch (err) {
//     return res.status(500).json({
//       success: false,
//       message: "Error fetching students",
//       error: err.message,
//     });
//   }
// };


// // SIGNUP Student
// const signUpStudent = async (req, res) => {
//   try {
//     const { name, email, age, course } = req.body;

//     const teacherId = req.teacherId; // From auth middleware

//     if (!teacherId) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized. Please login as Teacher first.",
//       });
//     }

//     if (!name || !email || !age || !course) {
//       return res
//         .status(400)
//         .json({ success: false, message: "All fields are required" });
//     }

//     const exist = await Student.findOne({ email });
//     if (exist) {
//       return res
//         .status(409)
//         .json({ success: false, message: "Student already registered" });
//     }

//     // Generate simple random password
//     // const password = Math.random().toString(36).slice(-8); // 8 character password
//     const password = generator.generate({
//             length: 8,
//             numbers: true,
//             uppercase: true,
//             symbols: true,
//             strict: true
//         });

//         const hashedPassword = await bcrypt.hash(password, 10);

//     const newStudent = await Student.create({
//       name,
//       email,
//       age,
//       teacherId,
//       course,
//       password: hashedPassword, 
//     });

//     // Nodemailer setup
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: "abimas654@gmail.com",
//         pass: "zuln bdce mxpw cwzd",
//       },
//       tls: {
//         rejectUnauthorized: false,
//       },
//     });

//     const mailOptions = {
//       from: "abimas654@gmail.com",
//       to: email,
//       subject: "Your Student Account Created",
//       text: `Hello ${name},\n\nYour account has been created.\nEmail: ${email}\nPassword: ${password}\n\nPlease login to your account.`,
//     };

//     transporter.sendMail(mailOptions, (err, info) => {
//       if (err) {
//         console.error("Error sending email:", err);
//       } else {
//         console.log("Email sent:", info.response);
//       }
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Student created successfully and email sent!",
//       student: newStudent,
//     });
//   } catch (err) {
//     return res.status(500).json({
//       success: false,
//       message: "Error signing up student",
//       error: err.message,
//     });
//   }
// };



// // DELETE Student
// const deleteStudent = async (req, res) => {
//   try {
//     const email = req.params.email;
//     const teacherId = req.teacherId; // From auth middleware
//     if (!teacherId) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized. Please login as Teacher first.",
//       });
//     }
//     const student = await Student.findOneAndDelete({
//       email: email,
//       teacherId: teacherId
//     });
//     if (!student) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Student not found" });
//     }
//     return res.status(200).json({
//       success: true,
//       message: `Student with email ${email} deleted successfully`,
//     });
//   } catch (err) {
//     return res.status(500).json({
//       success: false,
//       message: "Error deleting student",
//       error: err.message,
//     });
//   }
// };


// // UPDATE Student
// const updateStudent = async (req, res) => {
//   try {
//     const { email, name, age, course } = req.body;
//     const teacherId = req.teacherId; // From auth middleware
//     if (!teacherId) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized. Please login as Teacher first.",
//       });
//     }

//     const student = await Student.findOneAndUpdate(
//       { email, teacherId },
//       { name, age, course },
//       { new: true }
//     ).populate("teacherId", "name email");
//     if (!student) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Student not found" });
//     }

//     return res.status(200).json({
//       success: true,
//       message: `Student with email ${email} updated successfully`,
//       student,
//     });
//   } catch (err) {
//     return res.status(500).json({
//       success: false,
//       message: "Error updating student",
//       error: err.message,
//     });
//   }
// };

// // LOGIN
// const loginStudent = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const student = await Student.findOne({ email });
//     if (!student) {
//       return res
//         .status(401)
//         .json({ success: false, message: "Invalid email or password" });
//     }

//     const isMatch = await bcrypt.compare(password, student.password);
//     if (!isMatch) {
//       return res
//         .status(401)
//         .json({ success: false, message: "Invalid email or password" });
//     }

//     // Generate JWT token
//     const SECRET_KEY = "12s$d32fd#s$$552bgf@2e"
//     const studentToken = jwt.sign({ id: student._id }, SECRET_KEY, { expiresIn: '1h' });
//     // console.log("Generated JWT Token:", studentToken);

//     res.status(200).json({
//       success: true,
//       message: `Welcome ${student.name}, you are logged in!`,
//       studentToken: studentToken
//     });

//   } catch (err) {
//     return res.status(500).json({
//       success: false,
//       message: "Error login Student",
//       error: err.message,
//     });
//   }
// };

// module.exports = {
//   getStudent,
//   signUpStudent,
//   deleteStudent,
//   updateStudent,
//   loginStudent
// };


// ================================================================================================

const mongoose = require("mongoose");
const Student = require("../models/student");
const nodemailer = require("nodemailer");
const generator = require('generate-password');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// GET students (sorted latest first)
const getStudent = async (req, res) => {
  try {
    const teacherId = req.teacherId;
    if (!teacherId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login as Teacher first.",
      });
    }

    // query se page aur limit lo (?page=1&limit=5)
    const page = parseInt(req.query.page) || 1;   // default page = 1
    const limit = parseInt(req.query.limit) || 5; // default limit = 5
    const skip = (page - 1) * limit;
    // const skip = 50;

    // total students count for teacher
    const totalStudents = await Student.countDocuments({ teacherId });

    // pagination ke sath students fetch
    const students = await Student.find({ teacherId })
    .sort({ enrolledDate: -1 }) // latest first
    .populate("teacherId", "name email")
    .skip(skip)
    .limit(limit);
    // .lean(); 


    return res.status(200).json({
      success: true,
      students,
      currentPage: page,
      totalPages: Math.ceil(totalStudents / limit),
      totalStudents,
      message: students.length ? "Students fetched" : "No students found",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Error fetching students",
      error: err.message,
    });
  }
};



// SIGNUP Student
const signUpStudent = async (req, res) => {
  try {
    const { name, email, dob, course } = req.body;

    const teacherId = req.teacherId;

    if (!teacherId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login as Teacher first.",
      });
    }

    if (!name || !email || !dob || !course) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const exist = await Student.findOne({ email });
    if (exist) {
      return res
        .status(409)
        .json({ success: false, message: "Student already registered" });
    }

    // Generate simple random password
    const password = generator.generate({
      length: 8,
      numbers: true,
      uppercase: true,
      symbols: true,
      strict: true
    });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newStudent = await Student.create({
      name,
      email,
      dob, // store DOB
      teacherId,
      course,
      password: hashedPassword,
    });

    // Nodemailer setup
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "abimas654@gmail.com",
        pass: "zuln bdce mxpw cwzd",
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    const mailOptions = {
      from: "abimas654@gmail.com",
      to: email,
      subject: "Your Student Account Created",
      text: `Hello ${name},\n\nYour account has been created.\nEmail: ${email}\nPassword: ${password}\n\nPlease login to your account.`,
    };

    transporter.sendMail(mailOptions, (err, info) => {
      if (err) {
        console.error("Error sending email:", err);
      } else {
        console.log("Email sent:", info.response);
      }
    });

    return res.status(201).json({
      success: true,
      message: "Student created successfully and email sent!",
      student: newStudent,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Error signing up student",
      error: err.message,
    });
  }
};

// DELETE Student
const deleteStudent = async (req, res) => {
  try {
    const email = req.params.email;
    const teacherId = req.teacherId;
    if (!teacherId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login as Teacher first.",
      });
    }
    const student = await Student.findOneAndDelete({
      email: email,
      teacherId: teacherId
    });
    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }
    return res.status(200).json({
      success: true,
      message: `Student with email ${email} deleted successfully`,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Error deleting student",
      error: err.message,
    });
  }
};

// UPDATE Student
const updateStudent = async (req, res) => {
  try {
    const { email, name, dob, course } = req.body; // dob instead of age
    const teacherId = req.teacherId;
    if (!teacherId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login as Teacher first.",
      });
    }

    const student = await Student.findOneAndUpdate(
      { email, teacherId },
      { name, dob, course },
      { new: true }
    ).populate("teacherId", "name email");

    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    return res.status(200).json({
      success: true,
      message: `Student with email ${email} updated successfully`,
      student,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Error updating student",
      error: err.message,
    });
  }
};

// LOGIN
const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;
    const student = await Student.findOne({ email });
    if (!student) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    const SECRET_KEY = "12s$d32fd#s$$552bgf@2e"
    const studentToken = jwt.sign({ id: student._id }, SECRET_KEY, { expiresIn: '1h' });

    res.status(200).json({
      success: true,
      message: `Welcome ${student.name}, you are logged in!`,
      studentToken: studentToken
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Error login Student",
      error: err.message,
    });
  }
};

module.exports = {
  getStudent,
  signUpStudent,
  deleteStudent,
  updateStudent,
  loginStudent
};
