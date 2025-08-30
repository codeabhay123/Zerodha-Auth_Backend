const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const UserSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,  // extra: removes whitespace
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true, // auto converts to lowercase
  },
  password: {
    type: String,
    required: true,
  },
}, { timestamps: true }); // adds createdAt & updatedAt automatically

const UserModel = mongoose.model('User', UserSchema);
module.exports = UserModel;
