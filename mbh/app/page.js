"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function HomePage() {
  const slides = [
    {
      id: 1,
      image:
        "https://www.ndure.com/cdn/shop/files/1920-x-1080-1_57363a1f-8ac0-4cf3-b46f-ec914412bab3.jpg?v=1758517723",
      title: "Step Into Style",
      description: "Discover the latest trends in footwear",
    },
    {
      id: 2,
      image:
        "https://www.ndure.com/cdn/shop/files/1920-x-1080-2_b1d0fae6-ce68-490c-bbb2-3ce72a9de45b.jpg?v=1758517848",
      title: "New Arrivals",
      description: "Fresh designs for your collection",
    },
    {
      id: 3,
      image:
        "https://www.ndure.com/cdn/shop/files/1920-x-1080-4_44930731-9287-4468-8418-378560f2ea72.jpg?v=1758517909",
      title: "Comfort Meets Fashion",
      description: "Shoes that keep you moving",
    },
  ];

  const [current, setCurrent] = useState(0);

  // ✅ Fixed useEffect with slides.length as dependency
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <main className="relative w-full h-[90vh] overflow-hidden">
      {/* Slide Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white px-6">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              {slide.title}
            </h2>
            <p className="text-lg md:text-2xl mb-6">{slide.description}</p>
            <Link
              href="/store"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-lg transition"
            >
              Shop Now
            </Link>
          </div>
        </div>
      ))}
    </main>
  );
}
