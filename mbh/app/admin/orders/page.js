"use client";
import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const fetchOrders = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/orders");
    const data = await res.json();

    // Handle both { orders: [...] } and direct [...] responses
    const orderArray = Array.isArray(data)
      ? data
      : Array.isArray(data.orders)
      ? data.orders
      : [];

    setOrders(orderArray);
  } catch (err) {
    console.error("Failed to fetch orders", err);
    setOrders([]);
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  const updateStatus = async (id, newStatus) => {
    setUpdating(true);
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        fetchOrders();
      } else {
        console.error("Failed to update order status");
      }
    } catch (err) {
      console.error("Error updating order", err);
    } finally {
      setUpdating(false);
    }
  };

  // Delete order
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this order?")) return;
    try {
      await fetch(`http://localhost:5000/api/orders/${id}`, {
        method: "DELETE",
      });
      fetchOrders();
    } catch (err) {
      console.error("Error deleting order", err);
    }
  };

  if (loading) return <div className="p-8 text-gray-600">Loading orders...</div>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r p-6">
        <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
        <nav className="space-y-4">
          <a href="/admin" className="block text-gray-700 hover:text-black">
            📦 Products
          </a>
          <a
            href="/admin/orders"
            className="block text-black font-semibold"
          >
            🧾 Orders
          </a>
          <a href="/admin/users" className="block text-gray-700 hover:text-black">
            👤 Users
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Orders</h1>

        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="px-4 py-2">Customer</th>
                <th className="px-4 py-2">Phone</th>
                <th className="px-4 py-2">Address</th>
                <th className="px-4 py-2">Items</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2 font-medium">{o.customerName}</td>
                  <td className="px-4 py-2">{o.phone}</td>
                  <td className="px-4 py-2">{o.address}</td>
                  <td className="px-4 py-2 text-sm">
                    {o.cart.map((item, i) => (
                      <div key={i}>
                        {item.productId?.name || "Unknown"} × {item.quantity}
                      </div>
                    ))}
                  </td>
                  <td className="px-4 py-2">
                    <select
                      value={o.status || "Pending"}
                      onChange={(e) => updateStatus(o._id, e.target.value)}
                      className="border rounded px-2 py-1"
                      disabled={updating}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-600">
                    {new Date(o.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => handleDelete(o._id)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {orders.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-6 text-gray-500">
                    No orders found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
