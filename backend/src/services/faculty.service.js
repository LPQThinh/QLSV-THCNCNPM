
const facultyRepository = require('../repositories/faculty.repository');

const getAllFaculties = async (keyword) => {
    return facultyRepository.findAll(keyword);
};

const getFacultyById = async (id) => {
    const faculty = await facultyRepository.findById(id);

    if (!faculty) {
        throw new Error('Không tìm thấy khoa');
    }

    return faculty;
};

const validateFaculty = (data) => {
    const faculty_code = String(data.faculty_code || '').trim();
    const faculty_name = String(data.faculty_name || '').trim();

    if (!faculty_code || !faculty_name) {
        throw new Error('Vui lòng nhập mã khoa và tên khoa');
    }

    return {
        faculty_code,
        faculty_name,
        description: String(data.description || '').trim()
    };
};

const createFaculty = async (data) => {
    const faculty = validateFaculty(data);

    const existed = await facultyRepository.findByCode(faculty.faculty_code);

    if (existed) {
        throw new Error('Mã khoa đã tồn tại');
    }

    const id = await facultyRepository.create(faculty);
    return facultyRepository.findById(id);
};

const updateFaculty = async (id, data) => {
    await getFacultyById(id);

    const faculty = validateFaculty(data);

    const existed = await facultyRepository.findByCode(
        faculty.faculty_code,
        id
    );

    if (existed) {
        throw new Error('Mã khoa đã được sử dụng');
    }

    await facultyRepository.update(id, faculty);
    return facultyRepository.findById(id);
};

const deleteFaculty = async (id) => {
    await getFacultyById(id);

    const hasRelations = await facultyRepository.hasRelations(id);

    if (hasRelations) {
        throw new Error(
            'Không thể xóa khoa vì vẫn còn lớp hoặc giảng viên trực thuộc'
        );
    }

    return facultyRepository.remove(id);
};

module.exports = {
    getAllFaculties,
    getFacultyById,
    createFaculty,
    updateFaculty,
    deleteFaculty
};
