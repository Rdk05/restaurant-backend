import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const dbConnect = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected ${dbConnect.connection.host}`);
  } catch (error) {
    console.log("mongo connection error", error);
    process.exit(1);
  }
};

export default connectDB
