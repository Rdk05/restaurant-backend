import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    restaurantID: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    categoryName: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("category", categorySchema);
