
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authRepository = require('../repositories/auth.repository');

const login = async (username, password) => {
    const user = await authRepository.findByUsername(username);

    if (!user) {
        throw new Error('Tên đăng nhập hoặc mật khẩu không chính xác');
    }

    if (user.status !== 'ACTIVE') {
        throw new Error('Tài khoản đã bị khóa');
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!isPasswordValid) {
        throw new Error('Tên đăng nhập hoặc mật khẩu không chính xác');
    }

    const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );

    return {
        token,
        user: {
            id: user.id,
            username: user.username,
            full_name: user.full_name,
            email: user.email,
            phone: user.phone,
            role: user.role
        }
    };
};

const getProfile = async (id) => {
    const user = await authRepository.findById(id);

    if (!user || user.status !== 'ACTIVE') {
        throw new Error('Tài khoản không tồn tại hoặc đã bị khóa');
    }

    return user;
};

module.exports = {
    login,
    getProfile
};
