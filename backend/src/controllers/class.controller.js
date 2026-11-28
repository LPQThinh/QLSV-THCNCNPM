
const classService = require('../services/class.service');

const getAll = async (req, res) => {
    try {
        const data = await classService.getAll(req.query);
        res.json({ message: 'Lấy danh sách lớp thành công', data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getById = async (req, res) => {
    try {
        const data = await classService.getById(req.params.id);
        if (!data) return res.status(404).json({ message: 'Không tìm thấy lớp' });
        res.json({ data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const create = async (req, res) => {
    try {
        const result = await classService.create(req.body);
        res.status(201).json({ message: 'Thêm lớp thành công', data: result });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const update = async (req, res) => {
    try {
        const result = await classService.update(req.params.id, req.body);
        if (!result) return res.status(404).json({ message: 'Không tìm thấy lớp' });
        res.json({ message: 'Cập nhật lớp thành công' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const remove = async (req, res) => {
    try {
        const result = await classService.remove(req.params.id);
        if (!result) return res.status(404).json({ message: 'Không tìm thấy lớp' });
        res.json({ message: 'Xóa lớp thành công' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { getAll, getById, create, update, remove };
