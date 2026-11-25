
const studentRepository = require('../repositories/student.repository');

const getAllStudents = async () => {
    return await studentRepository.findAll();
};

const getStudentById = async (id) => {
    const student = await studentRepository.findById(id);

    if (!student) {
        throw new Error('Không tìm thấy sinh viên');
    }

    return student;
};

module.exports = {
    getAllStudents,
    getStudentById
};
