import mongoose from "mongoose";

const tableSchema = new mongoose.Schema(
  {
    restaurantID: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    tableName: String,
    capacity: Number,
    tableShape: String,
    status: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Table", tableSchema);
