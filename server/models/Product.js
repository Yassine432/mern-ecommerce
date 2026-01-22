import mongoose from "mongoose";

const productSchema = mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  countInStock: { type: Number, default: 0 },
});

const Product = mongoose.model("Product", productSchema);

export default Product;
