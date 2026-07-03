import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import cors from "cors";

// Routes Import
import userRouter from "./user/user.routes.js";

// Load Environment Variables
dotenv.config();

const app = express();

// --- 1. Middlewares (Order is Very Important) ---
app.use(morgan("dev")); // Logging ke liye
app.use(express.json()); // JSON body read karne ke liye
app.use(express.urlencoded({ extended: true })); // Form data read karne ke liye
app.use(cookieParser()); // Cookies handle karne ke liye
app.use(cors({
    origin:process.env.DOMAIN,
    credentials:true,
}));
// --- 2. Database Connection ---
mongoose.connect(process.env.DB_URL)
    .then(() => console.log("✅ DataBase Connected Successfully!"))
    .catch((err) => console.log("❌ DataBase Connection Failed:", err.message));

// --- 3. Routes ---

// Test Route (Check karne ke liye ki server zinda hai)
app.get("/", (req, res) => {
    res.json({ message: "Server is up and running!" });
});
import TransactionRouter from "./Transaction/Transaction.routes.js";
import DashboardRouter from "./dashboard/dashboard.route.js";
// User Routes
app.use("/api/user", userRouter);
app.use("/api/transaction", TransactionRouter);
app.use("/api/dashboard", DashboardRouter);


// --- 4. Server Start ---
const PORT = 3030;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});