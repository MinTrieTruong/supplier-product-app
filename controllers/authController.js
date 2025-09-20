const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Đăng ký
exports.register = async(req, res) => {
    const { username, password, email, phone } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        await User.create({ username, password: hashedPassword, email, phone });
        res.redirect("/auth/login");
    } catch (err) {
        res.send("User already exists!");
    }
};

// Form đăng ký
exports.registerForm = (req, res) => {
    res.render("auth/register");
};

// Đăng nhập
exports.login = async(req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user) return res.send("User not found!");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.send("Wrong password!");

    req.session.user = user; // Lưu user vào session
    res.redirect("/products"); // Ví dụ cho vào trang sản phẩm
};

// Form đăng nhập
exports.loginForm = (req, res) => {
    res.render("auth/login");
};

// Đăng xuất
exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect("/auth/login");
};