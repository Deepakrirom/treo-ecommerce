const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

const getUsers = async (req, res) => {
  const users = await User.find();

  res.json(users);
};
/// get all product
const getProducts = async (req, res) => {
  const products = await Product.find();

  res.json(products);
};
////get old orders
const getOrders = async (req, res) => {
  const orders = await Order.find()
    .populate("user", "name email");

  res.json(orders);
};
//// delete product
const deleteProduct = async (req, res) => {
  const product = await Product.findById(
    req.params.id
  );

  if (product) {
    await product.deleteOne();

    res.json({
      message: "Product Deleted",
    });
  } else {
    res.status(404).json({
      message: "Product Not Found",
    });
  }
};


/// delete users
const deleteUser = async (req, res) => {
  const user = await User.findById(
    req.params.id
  );

  if (user) {
    await user.deleteOne();

    res.json({
      message: "User Deleted",
    });
  } else {
    res.status(404).json({
      message: "User Not Found",
    });
  }
};


module.exports = {
  getUsers,
  getProducts,
  getOrders,
  deleteProduct,
  deleteUser,
};