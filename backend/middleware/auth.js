const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Customer = require('../models/Customer');

// Protect routes
exports.protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Tidak diizinkan mengakses rute ini (tidak ada token)'
    });
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    return res.status(500).json({
      success: false,
      message: 'Konfigurasi server tidak valid: JWT_SECRET belum diatur'
    });
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);

    let userAccount = null;
    if (decoded.role === 'customer') {
      userAccount = await Customer.findById(decoded.id);
      if (userAccount) {
        userAccount.role = 'customer';
      }
    } else {
      userAccount = await User.findById(decoded.id);
    }

    if (!userAccount) {
      return res.status(401).json({
        success: false,
        message: 'Pengguna tidak ditemukan (dari token)'
      });
    }

    req.user = userAccount;
    next();
  } catch (err) {
    let message = 'Tidak diizinkan mengakses rute ini (token tidak valid)';
    if (err.name === 'JsonWebTokenError') {
      message = 'Token tidak valid.';
    } else if (err.name === 'TokenExpiredError') {
      message = 'Token sudah kedaluwarsa.';
    }

    return res.status(401).json({
      success: false,
      message
    });
  }
};

exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Sesi tidak valid atau pengguna tidak terautentikasi.'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Peran pengguna ${req.user.role} tidak diizinkan mengakses rute ini`
      });
    }

    next();
  };
};
