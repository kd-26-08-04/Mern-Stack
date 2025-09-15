const express = require('express');
const router = express.Router();
const Shop = require('../models/Shop');
const User = require('../models/User');

// NOTE: admin is validated by credentials at signin: token contains role:admin
// simple middleware:
function adminOnly(req,res,next){
  const auth = req.headers.authorization?.split(' ')[1];
  if(!auth) return res.status(401).json({message:'No token'});
  const jwt = require('jsonwebtoken');
  try{
    const decoded = jwt.verify(auth, process.env.JWT_SECRET || 'secret123');
    if(decoded.role !== 'admin') return res.status(403).json({message:'Forbidden'});
    next();
  }catch(e){
    return res.status(401).json({message:'Invalid token'});
  }
}

router.get('/stats', adminOnly, async (req,res)=>{
  const totalShops = await Shop.countDocuments();
  const totalUsers = await User.countDocuments({ role: 'user' });
  const topShop = await Shop.find().sort({ avgRating: -1 }).limit(1);
  res.json({ totalShops, totalUsers, topShop });
});

router.get('/members', adminOnly, async (req,res)=>{
  const users = await User.find().select('-password').lean();
  res.json(users);
});

module.exports = router;
