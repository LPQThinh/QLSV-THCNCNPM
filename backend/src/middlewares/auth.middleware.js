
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

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await authService.getProfile(decoded.id);

        req.user = user;

        next();
    } catch (error) {
        return res.status(401).json({
            message: 'Token không hợp lệ, đã hết hạn hoặc tài khoản không hoạt động'
        });
    }
};

module.exports = authMiddleware;
