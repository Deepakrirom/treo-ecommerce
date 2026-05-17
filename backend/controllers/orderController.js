const Order = require("../models/Order");

const createOrder = async (req, res) => {
  const order = new Order({
    ...req.body,
    user: req.user.id,
  });

  const createdOrder = await order.save();

  res.status(201).json(createdOrder);
};

module.exports = {
  createOrder,
};