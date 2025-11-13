import mongoose from "mongoose";

const menuSchema = new mongoose.Schema(
  {
    restaurantID: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    menuName: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "category",
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    imageUrl: {
      type: String,
    },
    status: {
      type: String,
      enum: ["Available", "Unavailable"],
      default: "Available",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Menu", menuSchema);
