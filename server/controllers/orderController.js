import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const createOrder = async (req, res) => {
  const { orderItems, shippingAddress, totalPrice } = req.body;

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: "No order items" });
  }

  for (const item of orderItems) {
    const product = await Product.findById(item.product);

    if (!product) {
      return res.status(404).json({
        message: `Product not found: ${item.product}`,
      });
    }

    if (product.countInStock < item.quantity) {
      return res.status(400).json({
        message: `${product.name} is out of stock`,
      });
    }
  }

  // REDUCE STOCK
  for (const item of orderItems) {
    const product = await Product.findById(item.product);
    product.countInStock -= item.quantity;
    await product.save();
  }

  // CREATE ORDER
  const order = new Order({
    user: req.user._id,
    orderItems,
    shippingAddress,
    totalPrice,
    status: "pending",
  });

  const createdOrder = await order.save();

  res.status(201).json(createdOrder);
};

export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
};
