
const repository = require('../repositories/grade.repository');

const getAll = (filters) => repository.getAll(filters);

const getById = (id) => repository.getById(id);

const validateScore = (value, field) => {
    if (value === undefined || value === null || value === '') {
        return;
    }

    const score = Number(value);

    if (!Number.isFinite(score) || score < 0 || score > 10) {
        throw new Error(`${field} phải nằm trong khoảng từ 0 đến 10`);
    }
};

const validate = (data) => {
    if (!data.student_id || !data.subject_id) {
        throw new Error('Vui lòng chọn sinh viên và môn học');
    }

    validateScore(data.attendance_score, 'Điểm chuyên cần');
    validateScore(data.midterm_score, 'Điểm giữa kỳ');
    validateScore(data.final_score, 'Điểm cuối kỳ');
    validateScore(data.total_score, 'Điểm tổng kết');
};

const create = async (data) => {
    validate(data);
    return repository.create(data);
};

const update = async (id, data) => {
    validate(data);
    return repository.update(id, data);
};

const remove = (id) => repository.remove(id);

module.exports = { getAll, getById, create, update, remove };
