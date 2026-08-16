import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    oldPrice: { type: Number }, // optional - used to show discount price cut
    size: { type: [String], default: [] },
    color: { type: [String], default: [] },
    images: { type: [String], default: [] }, // multiple images supported
    description: { type: String, required: true },
    category: { type: String }, // optional (e.g. "Men", "Women")
   
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
