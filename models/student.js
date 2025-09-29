// const mongoose = require("mongoose");

// const studentSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   age: { type: Number, required: true },

//   teacherId: { 
//     type: mongoose.Schema.Types.ObjectId, 
//     ref: "Teacher",
//   },

//   course: { type: String, required: true },
//   password: { type: String, required: true },
//   enrolledDate: { type: Date, default: Date.now }
// });

// const Student = mongoose.model("Student", studentSchema);

// module.exports = Student;


const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  dob: { type: Date, required: true },

  teacherId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Teacher",
  },

  course: { type: String, required: true },
  password: { type: String, required: true },
  enrolledDate: { type: Date, default: Date.now }
});

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
