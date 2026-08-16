"use client";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";

// Temporary sample data (later you’ll fetch from MongoDB backend)
const products = [
  {
    _id: "1",
    name: "Men’s Running Shoes",
    price: 5500,
    description: "Lightweight, breathable, and durable running shoes.",
    image: "https://images.unsplash.com/photo-1606813907291-5c41de3b4a2d?w=800",
    sizes: [39, 40, 41, 42, 43, 44],
  },
  {
    _id: "2",
    name: "Women’s Sneakers",
    price: 6200,
    description: "Stylish sneakers for casual and sporty outfits.",
    image: "https://images.unsplash.com/photo-1600180758895-45e5a72c5e59?w=800",
    sizes: [36, 37, 38, 39, 40, 41],
  },
];

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const found = products.find((p) => p._id === id);
    setProduct(found);
  }, [id]);

  if (!product) {
    return <p className="text-center mt-10">Product not found</p>;
  }

  return (
    <div className="max-w-5xl mx-auto py-10 px-6 grid md:grid-cols-2 gap-10">
      {/* Product Image */}
      <div className="flex justify-center items-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full max-w-md rounded-lg shadow-lg"
        />
      </div>

      {/* Product Info */}
      <div>
        <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
        <p className="text-xl text-green-600 font-semibold mb-4">
          PKR {product.price}
        </p>
        <p className="text-gray-600 mb-6">{product.description}</p>

        {/* Sizes */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Select Size:</h3>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                className="px-4 py-2 border rounded hover:bg-green-600 hover:text-white transition"
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Add to Cart */}
        <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
