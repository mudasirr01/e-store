"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function StorePage() {
  const [products, setProducts] = useState([]);
  const [activeImages, setActiveImages] = useState({});
  const searchParams = useSearchParams();
  const category = searchParams.get("category");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/products", {
          cache: "no-store",
        });
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = category
    ? products.filter(
        (p) => p.category?.toLowerCase() === category.toLowerCase()
      )
    : products;

  const handleThumbnailClick = (productId, img) => {
    setActiveImages((prev) => ({ ...prev, [productId]: img }));
  };

  return (
    <div className="px-6 md:px-12 py-10 bg-white">
      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-tight">
          {category ? `${category} Collection` : "Our Latest Collection"}
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
          Explore the latest designs and premium comfort
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
        {filteredProducts.map((product) => {
          const mainImage =
            activeImages[product._id] ||
            (product.images?.length
              ? `http://localhost:5000${product.images[0]}`
              : "/placeholder.png");

          return (
            <div
              key={product._id}
              className="group text-center bg-white rounded-lg overflow-hidden cursor-pointer"
            >
              <Link href={`/store/${product._id}`}>
                {/* Product Image */}
                <div className="relative bg-gray-50 flex items-center justify-center overflow-hidden">
                  <img
                    src={mainImage}
                    alt={product.name}
                    className="object-contain w-full h-64 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>

              {/* Thumbnail Strip */}
              {product.images?.length > 1 && (
                <div className="flex justify-center gap-2 mt-3">
                  {product.images.slice(0, 4).map((img, i) => (
                    <button
                      key={i}
                      onClick={() =>
                        handleThumbnailClick(
                          product._id,
                          `http://localhost:5000${img}`
                        )
                      }
                      className={`w-10 h-10 border rounded-md overflow-hidden ${
                        activeImages[product._id] ===
                        `http://localhost:5000${img}`
                          ? "border-black"
                          : "border-gray-200"
                      }`}
                    >
                      <img
                        src={`http://localhost:5000${img}`}
                        alt={`thumb-${i}`}
                        className="object-cover w-full h-full"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Product Info */}
              <div className="mt-4">
                <Link href={`/store/${product._id}`}>
                  <h2 className="text-sm font-semibold text-gray-800 hover:underline truncate px-3">
                    {product.name}
                  </h2>
                </Link>
                <div className="mt-1 text-sm">
                  {product.oldPrice && (
                    <span className="text-gray-400 line-through mr-2">
                      Rs.{product.oldPrice.toLocaleString()}
                    </span>
                  )}
                  <span className="font-semibold text-black">
                    Rs.{product.price.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty state */}
      {filteredProducts.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No products found.</p>
      )}
    </div>
  );
}
