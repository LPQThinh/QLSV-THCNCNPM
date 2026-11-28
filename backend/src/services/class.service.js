
const repository = require('../repositories/class.repository');

const getAll = (filters) => repository.getAll(filters);

const getById = (id) => repository.getById(id);

const validate = (data) => {
    if (!data.class_code || !data.class_name || !data.faculty_id) {
        throw new Error('Vui lòng nhập mã lớp, tên lớp và khoa');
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
