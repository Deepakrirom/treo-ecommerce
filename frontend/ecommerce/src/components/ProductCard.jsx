import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="border rounded-lg p-4 shadow">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-60 object-cover"
      />

      <h2 className="text-lg font-bold mt-2">
        {product.name}
      </h2>

      <p className="text-gray-600">
        ₹{product.price}
      </p>

      <Link
        to={`/product/${product._id}`}
        className="bg-black text-white px-4 py-2 inline-block mt-3"
      >
        View Product
      </Link>
    </div>
  );
}

export default ProductCard;