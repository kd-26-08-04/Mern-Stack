const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const User = require('../models/User');
const Shop = require('../models/Shop');

const upload = multer({ dest: 'uploads/' });

// signup
router.post('/signup', upload.array('images',2), async (req,res)=>{
  try{
    const { name, email, password, role } = req.body;
    const existing = await User.findOne({email});
    if(existing) return res.status(400).json({message:'Email already registered'});
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password:hashed, role });
    if(role === 'store'){
      user.shopName = req.body.shopName;
      user.address = req.body.address;
      user.contactNumber = req.body.contactNumber;
      user.whatsapp = req.body.whatsapp;
      user.images = (req.files||[]).map(f=> f.path);
    }
    await user.save();
    // create shop document for store owner
    if(role==='store'){
      const shop = new Shop({
        owner: user._id,
        shopName: user.shopName,
        address: user.address,
        contactNumber: user.contactNumber,
        whatsapp: user.whatsapp,
        images: user.images
      });
      await shop.save();
    }
    res.json({message:'Registered'});
  }catch(err){
    console.error(err);
    res.status(500).json({message:'Server error'});
  }
});

// signin
router.post('/signin', async (req,res)=>{
  try{
    const { email, password } = req.body;

    // admin shortcut: credentials in env
    if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
      const token = jwt.sign({ id: 'admin', role: 'admin', email }, process.env.JWT_SECRET || 'secret123', { expiresIn: '7d' });
      return res.json({ token, user: { email, role:'admin', name:'Administrator' } });
    }

    const user = await User.findOne({email});
    if(!user) return res.status(400).json({message:'Invalid credentials'});
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({message:'Invalid credentials'});
    const token = jwt.sign({ id:user._id, role: user.role, email: user.email }, process.env.JWT_SECRET || 'secret123', { expiresIn: '7d' });
    res.json({ token, user: { id:user._id, name:user.name, email:user.email, role:user.role } });
  }catch(err){
    console.error(err);
    res.status(500).json({message:'Server error'});
  }
});

module.exports = router;
