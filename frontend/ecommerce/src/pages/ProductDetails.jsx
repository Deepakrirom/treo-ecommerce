import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await api.get(`/products/${id}`);

      setProduct(data);
    };

    fetchProduct();
  }, [id]);

  if (!product) return <h1>Loading...</h1>;

  return (
    <div className="container mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-8">
        <img
          src={product.image}
          alt={product.name}
          className="w-full"
        />

        <div>
          <h1 className="text-3xl font-bold">
            {product.name}
          </h1>

          <p className="mt-4 text-xl">
            ₹{product.price}
          </p>

          <p className="mt-4">
            {product.description}
          </p>

          <button className="bg-black text-white px-6 py-3 mt-6">
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails