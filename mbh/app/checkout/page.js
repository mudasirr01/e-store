"use client";

import { useCart } from "../context/CartContext";
import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 200 : 0;
  const total = subtotal + shipping;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePlaceOrder = async () => {
    if (!form.name || !form.phone || !form.address || !form.city) {
      alert("⚠️ Please fill all fields");
      return;
    }

    const orderData = { customer: form, items: cart, total };

    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        clearCart();
       toast.success("Order Placed!", {
  icon: "🎉",
  style: { background: "#16a34a", color: "#fff" },
});
      } else {
        toast.error(data.message || "Failed to place order");
      }
    } catch (err) {
      console.error(err);
      alert("Error placing order");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 px-4">
        {/* ===== Left: Customer Info ===== */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold mb-5">Shipping Information</h2>

          <div className="space-y-4">
            <input
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-1 focus:ring-black outline-none"
            />
            <input
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-1 focus:ring-black outline-none"
            />
            <input
              name="address"
              placeholder="Street Address"
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-1 focus:ring-black outline-none"
            />
            <input
              name="city"
              placeholder="City"
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-1 focus:ring-black outline-none"
            />
          </div>

          <div className="mt-8 border-t pt-6">
            <h3 className="text-lg font-medium mb-2">Payment Method</h3>
            <div className="flex items-center justify-between border border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-2 text-sm">
                <input type="radio" checked readOnly className="accent-black" />
                <span>Cash on Delivery</span>
              </div>
              <Image
                src="/icons/cash.svg"
                alt="Cash"
                width={28}
                height={28}
                className="opacity-70"
              />
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full mt-8 bg-black text-white py-3 rounded-lg text-sm font-semibold hover:bg-gray-800 transition-all"
          >
            Place Order
          </button>
        </div>

        {/* ===== Right: Order Summary ===== */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-fit">
          <h2 className="text-xl font-semibold mb-5">Order Summary</h2>

          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
            {cart.length === 0 ? (
              <p className="text-gray-500 text-sm">Your cart is empty.</p>
            ) : (
              cart.map((item, idx) => {
                const firstImage =
                  item.image ||
                  (Array.isArray(item.images) && item.images.length > 0
                    ? item.images[0]
                    : null);

                const imageUrl = firstImage
                  ? firstImage.startsWith("http")
                    ? firstImage
                    : `http://localhost:5000${
                        firstImage.startsWith("/uploads")
                          ? firstImage
                          : `/uploads/${firstImage}`
                      }`
                  : "/placeholder.png";

                return (
                  <div
                    key={idx}
                    className="flex justify-between items-center border-b border-gray-100 pb-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 border rounded-md overflow-hidden bg-gray-50">
                        <Image
                          src={imageUrl}
                          alt={item.name}
                          width={56}
                          height={56}
                          className="object-contain w-full h-full"
                          unoptimized
                        />
                      </div>
                      <div>
                        <h3 className="text-sm font-medium">{item.name}</h3>
                        <p className="text-xs text-gray-500">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold">
                      Rs {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          {cart.length > 0 && (
            <div className="mt-6 space-y-2 text-gray-700 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>Rs {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Rs {shipping}</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between text-base font-semibold">
                <span>Total</span>
                <span>Rs {total.toLocaleString()}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
