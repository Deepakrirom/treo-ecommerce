const Product = require("../models/Product");

const getProducts = async (req, res) => {
  const products = await Product.find();

  res.json(products);
};

const createProduct = async (req, res) => {
  const product = new Product(req.body);

  const savedProduct = await product.save();

  res.status(201).json(savedProduct);
};

module.exports = {
  getProducts,
  createProduct,
};