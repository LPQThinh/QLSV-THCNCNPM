
const studentService = require('../services/student.service');

const getAllStudents = async (req, res) => {
    try {
        const students = await studentService.getAllStudents();

        res.status(200).json({
            message: 'Lấy danh sách sinh viên thành công',
            data: students
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getStudentById = async (req, res) => {
    try {
        const student = await studentService.getStudentById(req.params.id);

        res.status(200).json({
            data: student
        });
    } catch (error) {
        res.status(404).json({
            message: error.message
        });
    }
};

module.exports = {
    getAllStudents,
    getStudentById
};
