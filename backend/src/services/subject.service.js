
const repository = require('../repositories/subject.repository');

const getAll = () => repository.getAll();

const getById = (id) => repository.getById(id);

const validate = (data) => {
    if (!data.subject_code || !data.subject_name) {
        throw new Error('Vui lòng nhập mã môn học và tên môn học');
    }

    if (!Number.isInteger(Number(data.credits)) || Number(data.credits) <= 0) {
        throw new Error('Số tín chỉ phải là số nguyên lớn hơn 0');
    }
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
