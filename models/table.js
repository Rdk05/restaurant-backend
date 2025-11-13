import mongoose from "mongoose";

const tableSchema = new mongoose.Schema(
  {
    restaurantID: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    tableName: String,
    capacity: Number,
    tableShape: {
      type: String,
      enum: ["Round", "Square", "Rectangle"],
      default: "Round",
    },
    status: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Table", tableSchema);
