require("dotenv").config();
const createError = require("http-errors");
const express = require("express");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const cors = require("cors");
const connectDB = require("./config/DBconnection");

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const mealplanRoutes = require("./routes/mealplanRoutes");
const recipeRoutes = require("./routes/recipeRoutes");
const customRoutes = require("./routes/customRoutes");
const groqRoutes = require("./routes/groqRoutes");

const app = express();

connectDB();

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
  process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Promise Rejection:", reason);
});
const allowedOrigins = [process.env.FRONTEND_URL, process.env.PRODUCTION_FRONTEND_URL];

const corsOptions = {
  origin: allowedOrigins,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Accept"],
  exposedHeaders: ["set-cookie"],
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Root route for health check
app.get('/', (req, res) => {
  res.send('Custom Crave Meal Planner API is running...');
});

// Handle favicon requests
app.get('/favicon.ico', (req, res) => res.status(204));

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/mealplan", mealplanRoutes);
app.use("/api/recipes", recipeRoutes);
app.use("/api/custom", customRoutes);
app.use("/api/groq", groqRoutes);
app.use((req, res, next) => {
  next(createError(404, "Resource not found"));
});

app.use((err, req, res, next) => {
  console.error("Error:", err.message || err);

  const statusCode = err.status || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
});

module.exports = app;
