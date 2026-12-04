
const facultyService = require('../services/faculty.service');

const getAllFaculties = async (req, res) => {
    try {
        const data = await facultyService.getAllFaculties(req.query.keyword || '');
        res.status(200).json({ data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getFacultyById = async (req, res) => {
    try {
        const data = await facultyService.getFacultyById(req.params.id);
        res.status(200).json({ data });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

const createFaculty = async (req, res) => {
    try {
        const data = await facultyService.createFaculty(req.body);
        res.status(201).json({
            message: 'Thêm khoa thành công',
            data
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateFaculty = async (req, res) => {
    try {
        const data = await facultyService.updateFaculty(req.params.id, req.body);
        res.status(200).json({
            message: 'Cập nhật khoa thành công',
            data
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteFaculty = async (req, res) => {
    try {
        await facultyService.deleteFaculty(req.params.id);
        res.status(200).json({ message: 'Xóa khoa thành công' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getAllFaculties,
    getFacultyById,
    createFaculty,
    updateFaculty,
    deleteFaculty
};
