const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ['donor', 'organization', 'admin'],
    default: 'donor',
  },
  // Add fields specific to organizations if embedding, or use a separate model
  organizationDetails: {
    organizationName: String,
    address: String,
    contactInfo: String,
    isVerified: { type: Boolean, default: false }, // Needs admin process
  },
  createdAt: { type: Date, default: Date.now },
});

// Password Hashing Middleware
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare password for login
UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);