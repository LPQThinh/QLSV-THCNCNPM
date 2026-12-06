
const studentService = require('../services/student.service');

const getAllStudents = async (req, res) => {
    try {
        const result = await studentService.getAllStudents(
            req.query,
            req.user
        );

        res.status(200).json({
            message: 'Lấy danh sách sinh viên thành công',
            ...result
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getStudentById = async (req, res) => {
    try {
        const student = await studentService.getStudentById(
            req.params.id,
            req.user
        );

        res.status(200).json({ data: student });
    } catch (error) {
        const status = error.message.includes('quyền') ? 403 : 404;
        res.status(status).json({ message: error.message });
    }
};

const getClasses = async (req, res) => {
    try {
        res.json({ data: await studentService.getClasses() });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getFaculties = async (req, res) => {
    try {
        res.json({ data: await studentService.getFaculties() });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createStudent = async (req, res) => {
    try {
        const student = await studentService.createStudent(req.body);

        res.status(201).json({
            message: 'Thêm sinh viên thành công',
            data: student
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateStudent = async (req, res) => {
    try {
        const student = await studentService.updateStudent(
            req.params.id,
            req.body
        );

        res.json({
            message: 'Cập nhật sinh viên thành công',
            data: student
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteStudent = async (req, res) => {
    try {
        await studentService.deleteStudent(req.params.id);
        res.json({ message: 'Xóa sinh viên thành công' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getAllStudents,
    getStudentById,
    getClasses,
    getFaculties,
    createStudent,
    updateStudent,
    deleteStudent
};
