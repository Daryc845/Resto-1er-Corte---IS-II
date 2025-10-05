import mongoose, { Document, Schema } from "mongoose";
import { OrderDTO } from "../dtos/OrderDTO";

export interface OrderDocument extends OrderDTO, Document {}

const OrderSchema: Schema = new Schema({
  customerID: { type: String, required: true },
  orderID: { type: String, required: true, unique: true },
  status: { type: String, enum: ["Received", "In progress", "Sended"], required: true }
});

export const OrderModel = mongoose.model<OrderDocument>("Order", OrderSchema);
