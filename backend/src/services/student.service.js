
const bcrypt = require('bcryptjs');
const studentRepository = require('../repositories/student.repository');

const getAllStudents = async (options = {}, user = {}) => {
    const page = Math.max(1, Number(options.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(options.limit) || 10));

    return studentRepository.findAll({
        keyword: options.keyword || '',
        facultyId: options.facultyId || '',
        classId: options.classId || '',
        page,
        limit
    }, user);
};

const getStudentById = async (id, user = {}) => {
    const student = await studentRepository.findById(id, user);

    if (!student) {
        throw new Error('Không tìm thấy sinh viên hoặc bạn không có quyền xem');
    }

    return student;
};

const getClasses = async () => studentRepository.findClasses();

const getFaculties = async () => studentRepository.findFaculties();

const createStudent = async (data) => {
    if (
        !data.student_code?.trim() ||
        !data.full_name?.trim() ||
        !data.password ||
        !data.class_id
    ) {
        throw new Error('Vui lòng nhập mã sinh viên, họ tên, mật khẩu và lớp');
    }

    if (data.password.length < 6) {
        throw new Error('Mật khẩu phải có ít nhất 6 ký tự');
    }

    const passwordHash = await bcrypt.hash(data.password, 10);

    const id = await studentRepository.create({
        ...data,
        password_hash: passwordHash
    });

    return studentRepository.findById(id, { role: 'ADMIN' });
};

const updateStudent = async (id, data) => {
    await getStudentById(id, { role: 'ADMIN' });

    if (
        !data.student_code?.trim() ||
        !data.full_name?.trim() ||
        !data.class_id
    ) {
        throw new Error('Mã sinh viên, họ tên và lớp là bắt buộc');
    }

    await studentRepository.update(id, data);

    return studentRepository.findById(id, { role: 'ADMIN' });
};

const deleteStudent = async (id) => {
    await getStudentById(id, { role: 'ADMIN' });
    return studentRepository.remove(id);
};

module.exports = {
    getAllStudents,
    getStudentById,
    getClasses,
    getFaculties,
    createStudent,
    updateStudent,
    deleteStudent
};
