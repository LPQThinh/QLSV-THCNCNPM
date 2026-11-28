
const dashboardRepository = require('../repositories/dashboard.repository');

const getOverview = async () => {
    const data = await dashboardRepository.getOverview();

    return {
        statistics: {
            totalStudents: data.students,
            totalTeachers: data.teachers,
            totalClasses: data.classes,
            totalFaculties: data.faculties,
            totalSubjects: data.subjects,
            activeStudents: data.activeStudents,
            totalGrades: data.grades,
            totalAssignments: data.assignments
        },
        recentStudents: data.recentStudents
    };
};

module.exports = { getOverview };
