const express = require('express');
const router = express.Router();
const Shop = require('../models/Shop');
const { authMiddleware } = require('../middleware/auth');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

// get all shops (public)
router.get('/', async (req,res)=>{
  const shops = await Shop.find().populate('owner','name email');
  res.json(shops);
});

// get single shop
router.get('/:id', async (req,res)=>{
  const shop = await Shop.findById(req.params.id).populate('reviews.userId','name');
  if(!shop) return res.status(404).json({message:'Not found'});
  res.json(shop);
});

// get current owner's shop (store owner)
router.get('/me/own', authMiddleware, async (req,res)=>{
  try{
    if(req.user.role !== 'store') return res.status(403).json({message:'Forbidden'});
    const shop = await Shop.findOne({ owner: req.user.id });
    res.json(shop || null);
  }catch(e){
    res.status(500).json({message:'Server error'});
  }
});

// create or update current owner's shop
router.post('/me/own', authMiddleware, upload.fields([
  { name: 'mainImage', maxCount: 1 },
  { name: 'ownerImage', maxCount: 1 },
  { name: 'images', maxCount: 5 }
]), async (req,res)=>{
  try{
    if(req.user.role !== 'store') return res.status(403).json({message:'Forbidden'});
    const body = req.body;
    const files = req.files || {};

    const update = {
      shopName: body.shopName,
      address: body.address,
      contactNumber: body.contactNumber,
      whatsapp: body.whatsapp,
      notes: body.notes,
    };

    if(files.mainImage?.[0]) update.mainImage = files.mainImage[0].path;
    if(files.ownerImage?.[0]) update.ownerImage = files.ownerImage[0].path;
    if(files.images?.length){
      // merge existing with new images if client sends existing list
      const existing = body.existingImages ? JSON.parse(body.existingImages) : [];
      update.images = [...existing, ...files.images.map(f=>f.path)].slice(0,5);
    } else if(body.images){
      // if client sends images array as strings (keep as-is)
      update.images = Array.isArray(body.images) ? body.images : [body.images];
    }

    let shop = await Shop.findOne({ owner: req.user.id });
    if(!shop){
      shop = new Shop({ owner: req.user.id, ...update });
    } else {
      Object.assign(shop, update);
    }
    await shop.save();
    res.json({ message:'Saved', shop });
  }catch(err){
    console.error(err);
    res.status(500).json({message:'Server error'});
  }
});

// add review (must be normal user)
router.post('/:id/review', authMiddleware, async (req,res)=>{
  try{
    if(req.user.role !== 'user') return res.status(403).json({message:'Only normal users can review'});
    const shop = await Shop.findById(req.params.id);
    if(!shop) return res.status(404).json({message:'Not found'});
    const { rating, comment } = req.body;
    shop.reviews.push({
      userId: req.user.id,
      name: req.userDoc?.name || 'Anonymous',
      rating: Number(rating),
      comment
    });
    await shop.updateRating();
    res.json({message:'Review added', shop});
  }catch(err){
    console.error(err);
    res.status(500).json({message:'Server error'});
  }
});

module.exports = router;
