import Order from "../models/order.model.js";
import User from "../models/user.model.js";

export const getUserOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.status(200).json(orders);
};

export const createOrder = async (req, res) => {
  const { name, provider, price } = req.body;
  const order = await Order.create({
    name,
    provider,
    price,
    user: req.user._id,
    status: "pending",
  });
  res.status(201).json(order);
};

export const markOrderPaid = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });

  order.status = "paid";
  await order.save();

  // Ajouter 10 points seulement si l'utilisateur est Agent, TL ou Master
  const user = await User.findById(order.user);
  if (["Agent", "TeamLeader", "Master"].includes(user.role)) {
    user.points += 10;
    await user.save();
  }

  res.status(200).json({ message: "Order marked as paid", order });
};
