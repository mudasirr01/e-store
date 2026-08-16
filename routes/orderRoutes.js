import express from "express";
import Order from "../models/Order.js";

const router = express.Router();

// ======================
// ✅ Create New Order
// ======================
router.post("/", async (req, res) => {
  try {
    const { customer, items, total } = req.body;

    if (!customer?.name || !customer?.phone || !customer?.address) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required fields" });
    }

    // Build new order document
    const order = new Order({
      customerName: customer.name,
      address: customer.address,
      phone: customer.phone,
      cart: items.map((item) => ({
        productId: item._id,
        quantity: item.quantity,
      })),
      total,
    });

    await order.save();

    return res
      .status(201)
      .json({ success: true, message: "Order placed successfully", order });
  } catch (err) {
    console.error("Order Error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: err.message });
  }
});

// ======================
// ✅ Get All Orders (Admin)
// ======================
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("cart.productId")
      .sort({ createdAt: -1 });

    return res.json({ success: true, orders });
  } catch (err) {
    console.error("Fetch Orders Error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch orders" });
  }
});

// ======================
// ✅ Update Order Status (Admin)
// ======================
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["Pending", "Shipped", "Delivered", "Cancelled"];

    if (!validStatuses.includes(status)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid order status" });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    return res.json({
      success: true,
      message: "Order status updated successfully",
      order: updatedOrder,
    });
  } catch (err) {
    console.error("Update Order Error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Failed to update order" });
  }
});

// ======================
// ✅ Delete Order (Admin)
// ======================
router.delete("/:id", async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);

    if (!deletedOrder) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    return res.json({
      success: true,
      message: "Order deleted successfully",
      order: deletedOrder,
    });
  } catch (err) {
    console.error("Delete Order Error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Failed to delete order" });
  }
});

export default router;
