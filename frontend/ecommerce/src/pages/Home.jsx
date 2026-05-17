import { useEffect, useState } from "react";

import axios from "axios";

function Home() {
  const [products, setProducts] = useState([]);

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/products"
        );

        setProducts(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
     

      {/* Hero Section */}
      <section className="bg-gray-100 h-[400px] flex flex-col items-center justify-center text-center">
        <h1 className="text-5xl font-bold mb-4">
          OfficeSupply
        </h1>

        <p className="text-lg text-gray-600 mb-6">
          Best Products with Best Prices
        </p>

        <button className="bg-black text-white px-6 py-3 rounded-lg">
          Shop Now
        </button>
      </section>

      {/* Products */}
      <section className="px-6 py-10">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Latest Products
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product._id}
              className="border rounded-xl p-4 shadow hover:shadow-lg transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-60 w-full object-cover rounded-lg"
              />

              <h3 className="text-xl font-semibold mt-4">
                {product.name}
              </h3>

              <p className="text-gray-600">
                ₹{product.price}
              </p>

              <button className="mt-4 bg-black text-white px-4 py-2 rounded-lg w-full">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;