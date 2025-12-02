const md5 = require("md5");
const jwt = require("jsonwebtoken");
const { User } = require("../models");
require("dotenv").config();

exports.register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const newUser = await User.create({
            name, email, password: md5(password), role
        });
        res.json({ message: "User registered", data: newUser });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email, password: md5(password) } });

        if (!user) return res.status(401).json({ message: "Invalid credentials" });
        
        // 1. BUAT PAYLOAD JWT
        const payload = {
            id: user.id,
            email: user.email,
            role: user.role
        };
        
        // 2. SIGN TOKEN
        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
            expiresIn: '2h' // Token berlaku 2 jam
        });

        // 3. KIRIM TOKEN KE PENGGUNA
        res.json({ 
            message: "Login success", 
            logged: true, 
            data: user,
            token: token // Token diberikan di sini
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};