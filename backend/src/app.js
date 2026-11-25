
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const studentRoutes = require('./routes/student.routes');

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

module.exports = app;
