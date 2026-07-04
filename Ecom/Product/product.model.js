import { ObjectId } from "mongodb";
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    required: true,
    minlength: 4,
    trim: true,
    type: String,
    maxlength: 50,
  },
  brand: {
    required: true,
    minlength: 4,
    trim: true,
    type: String,
    maxlength: 50,
  },
  price: {
    required: true,
    minlength: 4,
    type: Number,
  },
  quantity: {
    required: true,
    minlength: 4,
    type: Number,
  },
  sellerId: {
    required: true,
    ref: "User",
    type: ObjectId,
  },
  category: {
    type: String,
    required: true,
    trim: true,
    enum: [
      "grocery",
      "kitchen",
      "clothing",
      "electronics",
      "furniture",
      "bakery",
      "liquor",
      "music",
    ],
  },
  freeShipping: {
    type: Boolean,
    default: false,
  },
  color: {
    type: [String],
    required: false,
  },
  inStock: {
    type: Boolean,
    default: false,
  },
});

export const Product = mongoose.model("Product", productSchema);
