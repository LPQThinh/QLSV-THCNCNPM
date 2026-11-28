
const jwt = require('jsonwebtoken');
const authService = require('../services/auth.service');

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Không tìm thấy token xác thực'
            });
        }

        const token = authHeader.slice(7).trim();

        if (!token) {
            return res.status(401).json({
                message: 'Token không hợp lệ'
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!decoded.id) {
            return res.status(401).json({
                message: 'Token không hợp lệ'
            });
        }

        const user = await authService.getProfile(decoded.id);

        req.user = user;

        return next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                message: 'Token đã hết hạn. Vui lòng đăng nhập lại'
            });
        }

        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                message: 'Token không hợp lệ'
            });
        }

        return res.status(401).json({
            message: error.message || 'Tài khoản không hoạt động'
        });
    }
};

module.exports = authMiddleware;
