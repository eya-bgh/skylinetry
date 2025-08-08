import express from "express";
import {
  createOrder,
  getUserOrders,
  markOrderPaid,
} from "../controllers/order.controller.js";

const router = express.Router();

router.get("/", getUserOrders);
router.post("/", createOrder);
router.patch("/:id/pay", markOrderPaid);

export default router;
