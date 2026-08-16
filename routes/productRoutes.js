import express from "express";
import multer from "multer";
import Product from "../models/Product.js";
import fs from "fs";

const router = express.Router();

// === Multer setup for local uploads ===
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

// ✅ CREATE PRODUCT
router.post("/", upload.array("images", 5), async (req, res) => {
  try {
    const { name, price, size, color, description } = req.body;
    const imagePaths = req.files.map((file) => `/uploads/${file.filename}`);

    const product = new Product({
      name,
      price,
      size: size.split(",").map((s) => s.trim()),
      color: color.split(",").map((c) => c.trim()),
      description,
      images: imagePaths,
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    console.error("❌ Error adding product:", err);
    res.status(500).json({ error: "Failed to add product" });
  }
});

// ✅ GET ALL PRODUCTS
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error("❌ Error fetching products:", err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// ✅ GET SINGLE PRODUCT BY ID
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    console.error("❌ Error fetching product by ID:", err);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

// ✅ DELETE PRODUCT
router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // delete local image files
    product.images.forEach((imgPath) => {
      const fullPath = `.${imgPath}`;
      if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
    });

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting product:", err);
    res.status(500).json({ error: "Failed to delete product" });
  }
});

export default router;
