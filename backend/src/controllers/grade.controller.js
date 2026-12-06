const gradeService = require('../services/grade.service');

const getAll = async (req, res) => {
    try {
        const data = await gradeService.getAll(req.query, req.user);

        res.status(200).json({
            message: 'Lấy danh sách điểm thành công',
            data
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getById = async (req, res) => {
    try {
        const data = await gradeService.getById(
            req.params.id,
            req.user
        );

        if (!data) {
            return res.status(404).json({
                message: 'Không tìm thấy điểm'
            });
        }

        res.status(200).json({ data });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const create = async (req, res) => {
    try {
        const result = await gradeService.create(req.body);

        res.status(201).json({
            message: 'Nhập điểm thành công',
            data: result
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

const update = async (req, res) => {
    try {
        const result = await gradeService.update(
            req.params.id,
            req.body
        );

        if (!result) {
            return res.status(404).json({
                message: 'Không tìm thấy điểm'
            });
        }

        res.status(200).json({
            message: 'Cập nhật điểm thành công'
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

const remove = async (req, res) => {
    try {
        const result = await gradeService.remove(req.params.id);

        if (!result) {
            return res.status(404).json({
                message: 'Không tìm thấy điểm'
            });
        }

        res.status(200).json({
            message: 'Xóa điểm thành công'
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};