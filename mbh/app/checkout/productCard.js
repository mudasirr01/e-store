"use client";
import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="flex flex-col items-center text-center">
      <Link href={`/products/${product._id}`} className="w-full">
        <div className="w-full h-56 flex items-center justify-center bg-gray-50 rounded-lg shadow-sm hover:shadow-lg transition">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-48 object-contain"
          />
        </div>
      </Link>

      <h2 className="mt-3 text-base font-semibold">{product.name}</h2>
      <p className="text-gray-600">PKR {product.price}</p>

      {/* Add to Cart Button */}
      <button className="mt-2 px-4 py-2 text-sm bg-black text-white rounded hover:bg-gray-800 transition">
        Add to Cart
      </button>
    </div>
  );
}
