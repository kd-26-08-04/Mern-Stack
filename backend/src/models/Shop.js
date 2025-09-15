const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  rating: Number,
  comment: String,
  createdAt: { type: Date, default: Date.now }
});

const shopSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required:true },
  shopName: String,
  address: String,
  contactNumber: String,
  whatsapp: String,
  notes: String, // additional information notes
  mainImage: String, // main display image
  ownerImage: String, // store owner portrait
  images: [String], // gallery images (up to 5 recommended)
  avgRating: { type:Number, default:0 },
  totalRating: { type:Number, default:0 },
  ratingCount: { type:Number, default:0 },
  reviews: [reviewSchema],
  createdAt: { type:Date, default: Date.now }
});

shopSchema.methods.updateRating = function(){
  const total = this.reviews.reduce((s,r)=> s + (r.rating||0), 0);
  this.ratingCount = this.reviews.length;
  this.totalRating = total;
  this.avgRating = this.ratingCount ? (total / this.ratingCount) : 0;
  return this.save();
};

module.exports = mongoose.model('Shop', shopSchema);
