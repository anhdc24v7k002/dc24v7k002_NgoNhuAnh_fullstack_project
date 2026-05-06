const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserService = require("../models/user.model");

const SECRET = "secret_key";

exports.register = async (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body;

    if (!username || !email || !password || !confirmPassword) {
      return res
        .status(400)
        .json({ message: "Vui lòng nhập đầy đủ thông tin." });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Mật khẩu xác nhận không khớp." });
    }

    const userService = new UserService();

    const existedUser = await userService.findByEmail(email);

    if (existedUser) {
      return res.status(400).json({ message: "Email đã được đăng ký." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await userService.create({
      username,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Đăng ký thành công.",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userService = new UserService();

    const user = await userService.findByEmail(email);

    if (!user) {
      return res
        .status(400)
        .json({ message: "Email hoặc mật khẩu không đúng." });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res
        .status(400)
        .json({ message: "Email hoặc mật khẩu không đúng." });
    }

    const token = jwt.sign({ id: user._id, email: user.email }, SECRET, {
      expiresIn: "1d",
    });

    res.json({
      message: "Đăng nhập thành công.",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};
