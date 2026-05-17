const mongoose = require("mongoose");

const productSchema = mongoose.Schema(
  {
    name: String,

    price: Number,

    description: String,

    image: String,

    category: String,

    countInStock: Number,

    rating: {
      type: Number,
      default: 0,
    },

    numReviews: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Product", productSchema);
