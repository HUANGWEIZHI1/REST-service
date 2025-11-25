const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  job: { type: String, required: true },
  age: { type: Number },
  userId: { type: Number, required: true }
});

module.exports = mongoose.model('User', userSchema);