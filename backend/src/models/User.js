const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type:String, required:true },
  email: { type:String, required:true, unique:true },
  password: { type:String, required:true },
  role: { type:String, enum:['user','store'], default:'user' },
  // store owner specific
  shopName: String,
  address: String,
  contactNumber: String,
  whatsapp: String,
  images: [String],
  createdAt: { type:Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
