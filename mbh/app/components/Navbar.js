"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import { ShoppingBag, Menu } from "lucide-react";


export default function Navbar() {
  const { cart = [] } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Men", href: "/store?category=men" },
    { name: "Women", href: "/store?category=women" },
    { name: "Kids", href: "/store?category=kids" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="flex items-center justify-between px-6 md:px-12 py-4 max-w-7xl mx-auto">
        {/* Left: Logo */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu Button */}
          <Menu className="w-6 h-6 text-gray-700" />


          <Link href="/" className="text-3xl font-extrabold tracking-tight italic text-black">
            MBH
          </Link>
        </div>

        {/* Center: Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-gray-700 font-medium hover:text-black transition"
            >
              {link.name}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all duration-300 group-hover:w-full hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Right: Cart */}
        <div className="flex items-center gap-6">
          <Link href="/cart" className="relative text-2xl">
          
            <ShoppingBag className="w-6 h-6" />

            {cart.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-black text-white text-xs rounded-full px-[6px] py-[1px] font-semibold">
                {cart.length}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-3 text-gray-700 hover:bg-gray-50 transition"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
