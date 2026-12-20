const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const User = require('../models/User');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/kasir-uuk';
const name = process.env.ADMIN_NAME || 'Admin';
const email = process.env.ADMIN_EMAIL || 'admin@example.com';
const password = process.env.ADMIN_PASSWORD;

async function createAdmin() {
  if (!password) {
    console.error('ADMIN_PASSWORD environment variable is required.');
    process.exit(1);
  }

  await mongoose.connect(MONGO_URI);

  const existing = await User.findOne({ email });
  if (existing) {
    console.log('Admin dengan email ini sudah ada!');
    process.exit(0);
  }

  const admin = new User({
    name,
    email,
    password,
    role: 'admin',
  });
  await admin.save();
  console.log('Admin berhasil dibuat:', email);
  process.exit(0);
}

createAdmin().catch((err) => {
  console.error('Gagal membuat admin:', err);
  process.exit(1);
});
