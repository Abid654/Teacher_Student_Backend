// const fs = require("fs")
// const path = require("path")
// const filePath = path.join(__dirname, '../users.json');




// let users = [];

// //Get
// const getData = (req, res) => {
//     try {
//         const fileData = fs.readFileSync(filePath, 'utf-8');
//         const parsedData = JSON.parse(fileData);
//         return res.status(200).json(parsedData);
//     } catch (err) {
//         return res.status(500).json({
//             success: false,
//             message: "Error reading data",
//             error: err.message
//         });
//     }
// };


// if (fs.existsSync("users.json")) {
//     let data = fs.readFileSync("users.json", "utf8");
//     users = JSON.parse(data);
// }

// // SIGNUP
// const signUpController = (req, res) => {
//     try {
//         let user = req.body;


//         if (!user.name || !user.email || !user.password || !user.confirmPassword) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Please provide firstName, lastName, email, password and address"
//             });
//         }

//         // check password match
//         if (user.password !== user.confirmPassword) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Password and Confirm Password must be the same"
//             });
//         }

//         // check duplicate
//         let exist = users.find((u) => u.email === user.email);
//         if (exist) {
//             return res.status(409).json({
//                 success: false,
//                 message: "User already registered with this email"
//             });
//         }

//         // add user in array
//         users.unshift(user);
//         fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

//         res.status(201).json({
//             success: true,
//             message: "Signup successful! Your account has been created."
//         });
//     } catch (err) {
//         return res.status(500).json({
//             success: false,
//             message: "Error Signup user",
//             error: err.message
//         });
//     }
// };

// // LOGIN
// const loginController = (req, res) => {
//     try {
//         let loginData = req.body;

//         let user = users.find(
//             (u) => u.email === loginData.email && u.password === loginData.password
//         );

//         if (!user) {
//             return res.status(401).json({
//                 success: false,
//                 message: "Invalid email or password"
//             });
//         }

//         res.status(200).json({
//             success: true,
//             message: `Welcome ${user.name}, you are logged in!`
//         });
//     } catch (err) {
//         return res.status(500).json({
//             success: false,
//             message: "Error login user",
//             error: err.message
//         });
//     };
// }


// // DELETE
// const deleteController = (req, res) => {
//     try {
//         const userEmail = req.params.email;
//         // console.log(userEmail)

//         if (!userEmail) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Please provide email to delete user"
//             });
//         }

//         const userIndex = users.findIndex((u) => u.email === userEmail);

//         if (userIndex === -1) {
//             return res.status(404).json({
//                 success: false,
//                 message: "User not found"
//             });
//         }

//         users.splice(userIndex, 1);
//         fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

//         return res.status(200).json({
//             success: true,
//             message: `User with email ${userEmail} deleted successfully`
//         });
//     } catch (err) {
//         // console.log("hello")
//         return res.status(500).json({
//             success: false,
//             message: "Error deleting user",
//             error: err.message,
//         });
//     }
// };


// // Update
// const updateController = (req, res) => {
//     const { email, name, password, confirmPassword } = req.body;

//     if (!email) {
//         return res.status(400).json({
//             success: false,
//             message: "Email is required to update user"
//         });
//     }

//     // find user
//     const user = users.find(u => u.email === email);

//     if (!user) {
//         return res.status(404).json({
//             success: false,
//             message: "User not found"
//         });
//     }

//     // update only if
//     if (name) user.name = name;
//     if (password) user.password = password;
//     if (confirmPassword) user.confirmPassword = confirmPassword;

//     // save changes in file
//     fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

//     return res.status(200).json({
//         success: true,
//         message: `User with email ${email} updated successfully`,
//         user
//     });
// };



// module.exports = {
//     signUpController,
//     loginController,
//     getData,
//     deleteController,
//     updateController
// };

// =================================================================================================================================

const Teacher = require("../models/teacher");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// GET all teachers
const getTeacher = async (req, res) => {
  try {
    const users = await Teacher.find();
    if (users.length === 0) {
      return res.status(200).json({ success: true, message: "No users found", users: [] });
    }
    return res.status(200).json({ success: true, users });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Error reading data",
      error: err.message,
    });
  }
};

// SIGNUP
const signUpTeacher = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, message: "Passwords do not match" });
    }

    const exist = await Teacher.findOne({ email });
    if (exist) {
      return res.status(409).json({ success: false, message: "Teacher already registered" });
    }

    // password hash
    const hashedPassword = await bcrypt.hash(password, 10);
    const hashedConfirmPassword = await bcrypt.hash(confirmPassword, 10);

    // await Teacher.create({ name, email, password, confirmPassword });
    await Teacher.create({ name, email, password: hashedPassword, confirmPassword: hashedConfirmPassword });

    res.status(201).json({ success: true, message: "Signup successful! Account created." });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Error signing up", error: err.message });
  }
};

// LOGIN
const loginTeacher = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Teacher.findOne({ email });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    // compare plain password with hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    // Generate JWT token
    const secretKey = "12s$d32fd#stf#@2e"
    const teacherToken = jwt.sign({ id: user._id }, secretKey, { expiresIn: '1h' });
    // console.log("heelo teacher",user._id);

    res.status(200).json({
      success: true,
      message: `Welcome ${user.name}, you are logged in!`,
      // teacherId: user._id.toString(),
      teacherToken: teacherToken
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Error login Teacher",
      error: err.message,
    });
  }
};


// DELETE
const deleteTeacher = async (req, res) => {
  try {
    const { email } = req.params;

    const user = await Teacher.findOneAndDelete({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "Teacher not found" });
    }

    return res.status(200).json({ success: true, message: `Teacher with email ${email} deleted successfully` });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Error deleting Teacher", error: err.message });
  }
};

// UPDATE
const updateTeacher = async (req, res) => {
  try {
    const { email, name, password, confirmPassword } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required to update Teacher",
      });
    }

    const user = await Teacher.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    if (name) user.name = name;

    if (password || confirmPassword) {
      if (password !== confirmPassword) {
        return res.status(400).json({
          success: false,
          message: "Password and Confirm Password must be the same",
        });
      }
      user.password = password;
      user.confirmPassword = confirmPassword;
    }

    await user.save();

    return res.status(200).json({ success: true, message: `Teacher with email ${email} updated successfully` });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Error updating user",
      error: err.message,
    });
  }
};

module.exports = {
  signUpTeacher,
  loginTeacher,
  getTeacher,
  deleteTeacher,
  updateTeacher,
};

