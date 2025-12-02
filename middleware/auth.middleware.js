const jwt = require("jsonwebtoken");
require('dotenv').config();

exports.verifyToken = (req, res, next) => {
    // 1. Cek header 'Authorization' (Bearer Token)
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(403).json({ message: 'No token provided' });

    const token = authHeader.split(' ')[1]; // Ambil token setelah 'Bearer '

    // 2. Verifikasi token
    jwt.verify(token, process.env.JWT_SECRET_KEY, (err, decoded) => {
        if (err) return res.status(401).json({ message: 'Unauthorized' });

        // 3. Simpan data user (ID & Role) dari token ke request
        req.user = decoded; 
        next(); // Lanjut ke controller
    });
};

exports.isCustomer = (req, res, next) => {
    if (req.user.role === 'customer') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied: Must be a Customer' });
    }
};