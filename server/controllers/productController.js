import Product from "../models/Product.js";

export const getProducts = async (req, res) => {
  try {
    const keyword = req.query.keyword;

 
    const filter = keyword 
      ? { name: { $regex: keyword, $options: "i" } } 
      : {};

    const products = await Product.find(filter); 
    
    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
