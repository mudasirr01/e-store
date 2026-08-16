"use client";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    size: "",
    color: "",
    images: [],
    description: "",
  });
  const [previewImages, setPreviewImages] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // ✅ Fetch products safely
const fetchProducts = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/products");

    // Check for HTTP errors
    if (!res.ok) {
      console.error("Failed to fetch products, status:", res.status);
      setProducts([]); // fallback to empty array
      return;
    }

    const data = await res.json();

    // Ensure data is always an array
    const productsArray = Array.isArray(data)
      ? data
      : Array.isArray(data.products)
      ? data.products
      : [];

    setProducts(productsArray);
  } catch (err) {
    console.error("Failed to fetch products:", err);
    setProducts([]); // fallback to empty array
  }
};


  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ Handle text input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle image selection
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setFormData({ ...formData, images: files });
    setPreviewImages(files.map((file) => URL.createObjectURL(file)));
  };

  // ✅ Add or Edit product
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = new FormData();
    form.append("name", formData.name);
    form.append("price", formData.price);
    form.append("size", formData.size);
    form.append("color", formData.color);
    form.append("description", formData.description);

    formData.images.forEach((file) => {
      form.append("images", file);
    });

    try {
      const url = editingProduct
        ? `http://localhost:5000/api/products/${editingProduct._id}`
        : "http://localhost:5000/api/products";

      const method = editingProduct ? "PUT" : "POST";

      await fetch(url, {
        method,
        body: form,
      });

      // Reset form and reload products
      setFormData({
        name: "",
        price: "",
        size: "",
        color: "",
        images: [],
        description: "",
      });
      setPreviewImages([]);
      setEditingProduct(null);
      setShowForm(false);
      fetchProducts();
    } catch (err) {
      console.error("Error saving product", err);
    }
  };

  // ✅ Delete product
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await fetch(`http://localhost:5000/api/products/${id}`, { method: "DELETE" });
      fetchProducts();
    } catch (err) {
      console.error("Error deleting product", err);
    }
  };

  // ✅ Start editing
  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      size: product.size?.join(",") || "",
      color: product.color?.join(",") || "",
      images: [],
      description: product.description,
    });
    // Show existing images from backend
    setPreviewImages(product.images?.map((img) => `http://localhost:5000${img}`) || []);
    setShowForm(true);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r p-6">
        <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
        <nav className="space-y-4">
          <a href="/admin" className="block text-gray-700 hover:text-black">
            📦 Products
          </a>
          <a href="/admin/orders" className="block text-gray-700 hover:text-black">
            🧾 Orders
          </a>
          <a href="/admin/users" className="block text-gray-700 hover:text-black">
            👤 Users
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Products</h1>
          <button
            onClick={() => {
              setEditingProduct(null);
              setFormData({
                name: "",
                price: "",
                size: "",
                color: "",
                images: [],
                description: "",
              });
              setPreviewImages([]);
              setShowForm(true);
            }}
            className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
          >
            + Add New Product
          </button>
        </div>

        {/* Products Table */}
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="px-4 py-2">Image</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Price</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">
                    <img
                      src={`http://localhost:5000${p.images?.[0]}`}
                      alt={p.name}
                      className="h-16 w-16 object-cover rounded"
                    />
                  </td>
                  <td className="px-4 py-2 font-medium">{p.name}</td>
                  <td className="px-4 py-2">PKR {p.price}</td>
                  <td className="px-4 py-2 space-x-2">
                    <button
                      onClick={() => handleEdit(p)}
                      className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-gray-500">
                    No products found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
              <h2 className="text-xl font-bold mb-4">
                {editingProduct ? "Edit Product" : "Add Product"}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Product Name"
                  className="w-full border p-2 rounded"
                  required
                />
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Price"
                  className="w-full border p-2 rounded"
                  required
                />
                <input
                  type="text"
                  name="size"
                  value={formData.size}
                  onChange={handleChange}
                  placeholder="Sizes (comma separated)"
                  className="w-full border p-2 rounded"
                />
                <input
                  type="text"
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  placeholder="Colors (comma separated)"
                  className="w-full border p-2 rounded"
                />

                {/* Multiple Images Upload */}
                <div>
                  <label className="block font-semibold mb-2">
                    Product Images
                  </label>
                  <input
                    type="file"
                    name="images"
                    multiple
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full border p-2 rounded"
                  />
                  {previewImages.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {previewImages.map((src, idx) => (
                        <img
                          key={idx}
                          src={src}
                          alt="preview"
                          className="w-16 h-16 object-cover rounded border"
                        />
                      ))}
                    </div>
                  )}
                </div>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Product Description"
                  className="w-full border p-2 rounded"
                />

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
                  >
                    {editingProduct ? "Update" : "Add"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
