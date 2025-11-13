import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import indexRoute from "./routes.js";
import uploadRoute from "./routes/uploadRoute.js";

dotenv.config();
connectDB();
const app = express();

app.use(
  express.json({
    limit: "16kb",
  })
);

const corsOptions = {
  origin: "*",
  credentials: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

// Parse URL-encoded data
app.use(
  express.urlencoded({
    extended: true,
    limit: "16kb",
  })
);

app.use(express.static("public"));

app.use(cookieParser());
app.use(express.json());

// Serve uploaded files statically
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/webservices/upload", uploadRoute);

app.get("/", (req, res) => {
  res.send("🚀 Server is running with full middleware setup!");
});

app.use("/api/webservices", indexRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server started on http://localhost:${PORT}`);
});
