
const authService = require('../services/auth.service');

const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: 'Vui lòng nhập tên đăng nhập và mật khẩu'
            });
        }

        const result = await authService.login(username, password);

        res.status(200).json({
            message: 'Đăng nhập thành công',
            ...result
        });
    } catch (error) {
        res.status(401).json({
            message: error.message
        });
    }
};

const me = async (req, res) => {
    try {
        const user = await authService.getProfile(req.user.id);

        res.status(200).json({
            user
        });
    } catch (error) {
        res.status(401).json({
            message: error.message
        });
    }
};

module.exports = {
    login,
    me
};
