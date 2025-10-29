const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET all products
router.get('/', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// GET by category
router.get('/category/:category', async (req, res) => {
  const products = await Product.find({ category: req.params.category });
  res.json(products);
});

// GET by variant color
router.get('/by-color/:color', async (req, res) => {
  const products = await Product.find({ "variants.color": req.params.color });
  res.json(products);
});

module.exports = router;
