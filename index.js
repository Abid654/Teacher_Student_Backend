const express = require('express')
const app = express()
const TeacherRouter = require('./routes/teacherRoutes');
const StudentRouter = require('./routes/studentRoutes');
const CourseRouter = require('./routes/courseRoutes');
const dbConnect = require ('./db/dbConnect')
const port = 5000

app.use(express.json());

dbConnect();



// Use auth routes
app.use('/teacher', TeacherRouter);
app.use('/student', StudentRouter);
app.use('/course', CourseRouter);


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})