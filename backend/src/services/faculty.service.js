
const repository = require('../repositories/faculty.repository');

const getAll = () => repository.getAll();

const getById = (id) => repository.getById(id);

const validate = (data) => {
    if (!data.faculty_code || !data.faculty_name) {
        throw new Error('Vui lòng nhập mã khoa và tên khoa');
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
