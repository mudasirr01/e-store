"use client";
import { useCart } from "../context/CartContext";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 0 ? 200 : 0;
  const total = subtotal + shipping;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">🛒 Your cart is empty</p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* 🛍️ Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item, index) => {
              // ensure correct image URL
              const imageUrl =
                item.images && item.images.length > 0
                  ? `http://localhost:5000${item.images[0]}`
                  : "/placeholder.png";

              return (
                <div
                  key={index}
                  className="flex items-center justify-between bg-white rounded-xl shadow-md p-4 border"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-24 flex-shrink-0">
                      <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-md ">
                        <Image
                          src={imageUrl}
                          alt={item.name}
                          width={96}
                          height={96}
                          className="object-contain w-full h-full"
                          unoptimized
                        />
                      </div>

                    </div>
                    <div>
                      <h2 className="font-semibold text-lg">{item.name}</h2>
                      <p className="text-gray-500">
                        Size: <span className="font-medium">{item.size}</span> |{" "}
                        Color: <span className="font-medium">{item.color}</span>
                      </p>
                      <p className="font-semibold text-black">
                        PKR {item.price.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() =>
                        updateQuantity(index, Math.max(1, item.quantity - 1))
                      }
                      className="px-2 py-1 bg-gray-200 rounded-md"
                    >
                      –
                    </button>
                    <span className="font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(index, item.quantity + 1)}
                      className="px-2 py-1 bg-gray-200 rounded-md"
                    >
                      +
                    </button>
                  </div>

                  {/* Subtotal + Remove */}
                  <div className="text-right">
                    <p className="font-semibold">
                      PKR {(item.price * item.quantity).toLocaleString()}
                    </p>
                    <button
                      onClick={() => removeFromCart(index)}
                      className="text-red-500 text-sm mt-1 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}

            <button
              onClick={clearCart}
              className="mt-6 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Clear Cart
            </button>
          </div>

          {/* 💳 Summary Section */}
          <div className="bg-white rounded-xl shadow-md p-6 border">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>PKR {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>PKR {shipping.toLocaleString()}</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>PKR {total.toLocaleString()}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="mt-6 w-full block text-center py-3 bg-black text-white rounded-lg hover:bg-gray-800"
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
