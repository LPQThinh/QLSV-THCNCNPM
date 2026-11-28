
const dashboardService = require('../services/dashboard.service');

const getOverview = async (req, res) => {
    try {
        const data = await dashboardService.getOverview();

        res.status(200).json({
            message: 'Lấy dữ liệu tổng quan thành công',
            data
        });
    } catch (error) {
        console.error('Dashboard error:', error);

        res.status(500).json({
            message: 'Không thể lấy dữ liệu tổng quan',
            error: error.message
        });
    }
};

module.exports = { getOverview };
