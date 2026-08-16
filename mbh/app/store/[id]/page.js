"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useCart } from "../../context/CartContext";

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [mainImage, setMainImage] = useState("");

  // Fetch product by ID
  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/products/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product");
        const data = await res.json();
        setProduct(data);

        if (data.images && data.images.length > 0) {
          setMainImage(`http://localhost:5000${data.images[0]}`);
        }
      } catch (err) {
        console.error("❌ Error fetching product:", err);
      }
    };

    fetchProduct();
  }, [id]);

  if (!product) return <p className="text-center py-10">Loading...</p>;

  // Convert sizes and colors safely
  const sizes = Array.isArray(product.size)
    ? product.size
    : product.size?.split(",") || [];

  const colors = Array.isArray(product.color)
    ? product.color
    : product.color?.split(",") || [];

  return (
    <div className="max-w-6xl mx-auto py-10 px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* === LEFT: Product Images === */}
      <div>
        {/* Main Image */}
        {mainImage && (
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-[500px] object-cover rounded-lg border mb-4"
          />
        )}

        {/* Thumbnails */}
        <div className="flex gap-3">
          {product.images?.map((img, i) => {
            const fullURL = `http://localhost:5000${img}`;
            return (
              <img
                key={i}
                src={fullURL}
                alt={`thumbnail-${i}`}
                onClick={() => setMainImage(fullURL)}
                className={`w-20 h-20 object-cover border rounded cursor-pointer transition ${
                  mainImage === fullURL
                    ? "border-black scale-105"
                    : "border-gray-300 hover:border-black"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* === RIGHT: Product Info === */}
      <div>
        <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
        <p className="text-gray-500 text-sm mb-2">{product.sku || "SKU-001"}</p>
        <p className="text-2xl font-semibold text-black mb-6">
          PKR {product.price}
        </p>

        {/* Colors */}
        {colors.length > 0 && (
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Color:</h3>
            <div className="flex gap-2">
              {colors.map((color, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 border rounded-md capitalize ${
                    selectedColor === color
                      ? "bg-black text-white"
                      : "bg-white hover:border-black"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sizes */}
        {sizes.length > 0 && (
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Size:</h3>
            <div className="grid grid-cols-3 gap-2">
              {sizes.map((size, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 border rounded-md ${
                    selectedSize === size
                      ? "bg-black text-white"
                      : "bg-white hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Add to Cart */}
        <button
          className="w-full py-3 bg-black text-white font-semibold rounded-md hover:bg-gray-800 transition"
          onClick={() => {
            if (!selectedSize || !selectedColor) {
              alert("Please select a size and color before adding to cart.");
              return;
            }
            addToCart({
              ...product,
              size: selectedSize,
              color: selectedColor,
            });
          }}
        >
          ADD TO BAG
        </button>

        {/* Description */}
        <div className="mt-8">
          <h3 className="font-semibold mb-2">Product Description</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            {product.description ||
              "This is a premium product designed with modern style and comfort in mind. Perfect for everyday wear."}
          </p>
        </div>
      </div>
    </div>
  );
}
