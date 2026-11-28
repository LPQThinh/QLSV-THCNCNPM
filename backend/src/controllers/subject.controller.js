
const subjectService = require('../services/subject.service');

const getAll = async (req, res) => {
    try {
        const data = await subjectService.getAll();
        res.json({ message: 'Lấy danh sách môn học thành công', data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getById = async (req, res) => {
    try {
        const data = await subjectService.getById(req.params.id);
        if (!data) return res.status(404).json({ message: 'Không tìm thấy môn học' });
        res.json({ data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const create = async (req, res) => {
    try {
        const result = await subjectService.create(req.body);
        res.status(201).json({ message: 'Thêm môn học thành công', data: result });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const update = async (req, res) => {
    try {
        const result = await subjectService.update(req.params.id, req.body);
        if (!result) return res.status(404).json({ message: 'Không tìm thấy môn học' });
        res.json({ message: 'Cập nhật môn học thành công' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const remove = async (req, res) => {
    try {
        const result = await subjectService.remove(req.params.id);
        if (!result) return res.status(404).json({ message: 'Không tìm thấy môn học' });
        res.json({ message: 'Xóa môn học thành công' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { getAll, getById, create, update, remove };
