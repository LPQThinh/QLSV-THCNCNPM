
const facultyService = require('../services/faculty.service');

const getAll = async (req, res) => {
    try {
        const data = await facultyService.getAll();
        res.json({ message: 'Lấy danh sách khoa thành công', data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getById = async (req, res) => {
    try {
        const data = await facultyService.getById(req.params.id);
        if (!data) return res.status(404).json({ message: 'Không tìm thấy khoa' });
        res.json({ data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const create = async (req, res) => {
    try {
        const result = await facultyService.create(req.body);
        res.status(201).json({ message: 'Thêm khoa thành công', data: result });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const update = async (req, res) => {
    try {
        const result = await facultyService.update(req.params.id, req.body);
        if (!result) return res.status(404).json({ message: 'Không tìm thấy khoa' });
        res.json({ message: 'Cập nhật khoa thành công' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const remove = async (req, res) => {
    try {
        const result = await facultyService.remove(req.params.id);
        if (!result) return res.status(404).json({ message: 'Không tìm thấy khoa' });
        res.json({ message: 'Xóa khoa thành công' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { getAll, getById, create, update, remove };
