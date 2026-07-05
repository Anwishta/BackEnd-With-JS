import mongoose from "mongoose";

const orderItems = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
    },
    quantity: {
        type: Number,
        required: true
    }
}, {timestamps: true})

const orderSchema = new mongoose.Schema({
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    orderItems: [orderItems],
    status: {
        type: String,
        enum: ["PENDING", "DELIVERED", "CANCELLED"]
    },
    paymentMethod: ["Cash on Delivery", "Debit Card", "UPI", "QR Code"]
}, {timestamps: true});

export const Order = mongoose.model("Order", orderSchema)