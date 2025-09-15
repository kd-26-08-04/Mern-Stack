const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = {
  authMiddleware: async (req,res,next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if(!token) return res.status(401).json({message:'No token'});
    try{
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
      req.user = decoded;
      // attach full user if needed
      req.userDoc = await User.findById(decoded.id).select('-password');
      next();
    }catch(err){
      return res.status(401).json({message:'Invalid token'});
    }
  }
};
