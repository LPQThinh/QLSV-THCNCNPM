
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const studentRoutes = require('./routes/student.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const classRoutes = require('./routes/class.routes');
const facultyRoutes = require('./routes/faculty.routes');
const gradeRoutes = require('./routes/grade.routes');
const subjectRoutes = require('./routes/subject.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: 'Student Management API is running'
    });
});

app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/classes', classRoutes);
app.use('/api/faculties', facultyRoutes);
app.use('/api/grades', gradeRoutes);
app.use('/api/subjects', subjectRoutes);

module.exports = app;
