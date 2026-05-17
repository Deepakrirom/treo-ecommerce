const express = require("express");

const router = express.Router();

const {
  getUsers,
  getProducts,
  getOrders,
  deleteProduct,
  deleteUser,
} = require("../controllers/adminController");

const { protect } = require("../middleware/authMiddleware");

const { admin } = require("../middleware/adminMiddleware");

router.get("/users", protect, admin, getUsers);

router.get("/products", protect, admin, getProducts);

router.get("/orders", protect, admin, getOrders);

router.delete("/products/:id", protect, admin, deleteProduct);

router.delete("/users/:id", protect, admin, deleteUser);

module.exports = router;
